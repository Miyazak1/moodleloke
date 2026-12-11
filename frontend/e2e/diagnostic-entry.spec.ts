import { test, expect } from '@playwright/test';
import { mockDiagnostic } from './helpers/diagnostic-fixture';

async function boot(page: import('@playwright/test').Page, signedIn = true, locale = 'en') {
  await page.addInitScript(({ signedIn, locale }) => { localStorage.setItem('moodlelike.locale', locale); localStorage.setItem('moodlelike.localeSource', 'manual'); if (signedIn) localStorage.setItem('moodlelike.accessToken', 'diagnostic-test-token'); }, { signedIn, locale });
  await page.route('**/*', route => { const url = new URL(route.request().url()); if (!['127.0.0.1', 'localhost'].includes(url.hostname)) return route.abort(); return route.fallback(); });
  await page.route('**/api/v1/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/v1/auth/me' && signedIn) return route.fulfill({ json: { id: '42', email: 'student@example.test', role: 'student', displayName: 'Student', emailVerifiedAt: '2026-12-01T00:00:00Z' } });
    if (path.includes('/auth/')) return route.fulfill({ status: 401, json: { message: 'Unauthenticated' } });
    return route.fulfill({ json: { items: [] } });
  });
  return mockDiagnostic(page);
}

test('Math 1.43 known generation failure starts a fresh intent while network retries remain idempotent',async({page})=>{
  const state=await boot(page);let failedRequest='';let failed=false;
  await page.route('**/api/v1/agent/diagnostics/start',route=>{
    if(!failed){failed=true;failedRequest=route.request().postDataJSON().clientRequestId;return route.fulfill({status:503,json:{errorCode:'VERIFIED_MATH_TASK_FAILED',message:'Local generation failure'}});}
    return route.fallback();
  });
  await page.goto('/diagnostic');await page.getByRole('button',{name:'Start free diagnostic',exact:true}).click();await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button',{name:'Start free diagnostic',exact:true}).click();await expect(page).toHaveURL(/roundId=81/);expect(state.starts[0].clientRequestId).not.toBe(failedRequest);
});

test('diagnostic entry puts distinct diagnostic and Agent actions in the first viewport', async ({ page }, testInfo) => {
  await boot(page, false); await page.goto('/');
  const hero = page.locator('[data-home-hero="diagnostic-and-agent"]');
  await expect(hero.getByRole('link', { name: 'Start free diagnostic', exact: true })).toBeInViewport();
  await expect(hero.getByRole('link', { name: 'Enter Learning Agent', exact: true })).toBeInViewport();
  await expect(hero.locator('.home-hero-copy')).toHaveCSS('opacity', '1');
  await expect(hero.getByRole('link', { name: 'Start free diagnostic' })).toHaveAttribute('href', '/diagnostic');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({ path: testInfo.outputPath('home-first-viewport.png') });
  const menu = page.getByRole('button', { name: 'Open navigation', exact: true });
  if (await menu.isVisible()) {
    await menu.click(); await expect(page.getByRole('link', { name: 'Free diagnostic', exact: true })).toBeVisible();
    await expect(page.locator('.learning-header').getByRole('link', { name: 'CSCA exam guide' })).toBeVisible();
    await page.keyboard.press('Escape'); await expect(menu).toBeFocused(); await expect(menu).toHaveAttribute('aria-expanded', 'false');
  }
  await hero.getByRole('link', { name: 'Start free diagnostic' }).click();
  await expect(page).toHaveURL(/\/diagnostic$/);
  await page.getByLabel('Subject', { exact: true }).selectOption('physics');
  await page.getByLabel('Question language').selectOption('zh');
  await page.getByRole('button', { name: 'Sign in to start' }).click();
  await expect(page).toHaveURL(/\/auth\?/);
  const returned = new URL(page.url()).searchParams.get('redirect');
  expect(returned).toBe('/diagnostic?subject=physics&language=zh');
});

test('diagnostic entry saves answers, restores on refresh and delivers a persistent independent report', async ({ page }, testInfo) => {
  const state = await boot(page); await page.goto('/diagnostic');
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page).toHaveURL(/roundId=81/);
  await expect(page.getByText('Answer independently.', { exact: false })).toBeVisible();
  await expect(page.getByTestId('question-figure')).toBeVisible();
  await expect(page.getByText('Use the function definition to find the answer.')).toHaveCount(0);
  await page.getByRole('button', { name: 'A All real numbers' }).click();
  await expect.poll(() => state.answers['101']).toBe('A');
  await page.reload(); await expect(page.getByRole('button', { name: 'A All real numbers' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.getByRole('button', { name: 'A 2', exact: true }).click();
  await expect.poll(() => state.answers['102']).toBe('A');
  await page.getByRole('button', { name: 'Submit diagnostic', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your diagnostic report' })).toBeVisible();
  await expect(page.getByText('Connected to your learning record', { exact: true })).toBeVisible();
  await expect(page.locator('.diagnostic-report')).not.toContainText('函数');
  expect(state.checks).toBe(0); expect(state.starts).toHaveLength(1); expect(state.starts[0]).not.toHaveProperty('questionCount');
  await page.reload(); await expect(page.getByRole('heading', { name: 'Your diagnostic report' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
  await expect(page.getByRole('button', { name: 'Review this diagnostic in Agent' })).toBeEnabled();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({ path: testInfo.outputPath('diagnostic-report.png'), fullPage: true });
});

test('diagnostic entry preserves the selected question language independently from the English interface', async ({ page }) => {
  const state = await boot(page); await page.goto('/diagnostic?language=zh');
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page.locator('.diagnostic-question h2')).toContainText('定义域');
  expect(state.starts[0].questionLanguage).toBe('zh');
  await page.getByRole('button', { name: 'Submit diagnostic', exact: true }).click();
  await page.getByRole('button', { name: 'Submit', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your diagnostic report' })).toBeVisible();
  await page.locator('.diagnostic-report summary').click();
  await expect(page.locator('.diagnostic-review-question').first()).toContainText('定义域');
});

test('diagnostic entry retries an ambiguous start with the same request identity', async ({ page }) => {
  const state = await boot(page); state.lostLaunch = true; await page.goto('/diagnostic');
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page.reload(); await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page).toHaveURL(/roundId=81/);
  expect(state.starts).toHaveLength(2); expect(state.starts[0].clientRequestId).toBe(state.starts[1].clientRequestId);
});

test('diagnostic entry exposes supply failure without creating an ordinary practice substitute', async ({ page }) => {
  const state = await boot(page); state.startFailure = 400; await page.goto('/diagnostic');
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('not enough suitable diagnostic questions');
  await expect(page.getByLabel('Subject', { exact: true })).toHaveValue('math');
  expect(state.practices).toHaveLength(0);
});

test('diagnostic entry blocks new practice until report synchronization succeeds', async ({ page }) => {
  const state = await boot(page); state.submitted = true; state.syncFailures = 1; await page.goto('/diagnostic?roundId=81&view=report');
  await expect(page.getByText('Your report is saved, but', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start focused practice' })).toBeDisabled();
  await page.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Start focused practice' })).toBeEnabled();
  expect(state.settlements).toBeGreaterThanOrEqual(2);
});

test('diagnostic entry retries failed autosave before allowing a report', async ({ page }) => {
  const state = await boot(page); await page.goto('/diagnostic');
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page.getByRole('button', { name: 'A All real numbers' })).toBeVisible();
  state.saveFailures = 1; await page.getByRole('button', { name: 'A All real numbers' }).click();
  await expect(page.getByText('Saving has not completed.', { exact: false })).toBeVisible();
  expect(state.submitted).toBe(false);
  await page.getByRole('button', { name: 'Retry', exact: true }).click();
  await expect.poll(() => state.answers['101']).toBe('A');
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('diagnostic entry handles a changed version without silently overwriting it', async ({ page }) => {
  const state = await boot(page); await page.goto('/diagnostic');
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page.getByRole('button', { name: 'A All real numbers' })).toBeVisible();
  state.version++;
  await page.getByRole('button', { name: 'A All real numbers' }).click();
  await expect(page.getByRole('alert')).toContainText('changed in another request');
  await expect(page.getByRole('button', { name: 'Submit diagnostic', exact: true })).toBeDisabled();
  expect(state.answers).toEqual({});
  await page.getByRole('button', { name: 'Reload saved version', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Submit diagnostic', exact: true })).toBeEnabled();
});

test('diagnostic entry does not show another account’s report or answer controls', async ({ page }) => {
  const state = await boot(page); state.forbidden = true; await page.goto('/diagnostic?roundId=81&view=report');
  await expect(page.getByRole('alert')).toContainText('unavailable for this account');
  await expect(page.locator('.diagnostic-question,.diagnostic-report')).toHaveCount(0);
});

test('diagnostic entry keeps the Chinese first viewport clear and the phone menu usable', async ({ page }, testInfo) => {
  await boot(page, false, 'zh-CN'); await page.goto('/');
  const hero = page.locator('[data-home-hero="diagnostic-and-agent"]');
  await expect(hero.getByRole('link', { name: '开始免费诊断', exact: true })).toBeInViewport();
  await expect(hero.getByRole('link', { name: '进入学习 Agent', exact: true })).toBeInViewport();
  await expect(hero.locator('.home-hero-copy')).toHaveCSS('opacity', '1');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({ path: testInfo.outputPath('home-chinese.png') });
});

test('diagnostic entry keeps a submitted round closed when report loading fails', async ({ page }) => {
  const state = await boot(page); state.submitted = true; state.reportFailures = 1;
  await page.goto('/diagnostic?roundId=81&view=report');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('.diagnostic-question')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Submit diagnostic', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Reload saved version', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your diagnostic report' })).toBeVisible();
});

test('diagnostic entry returns from login to the selected diagnostic without auto-starting it', async ({ page }) => {
  const state = await boot(page, false);
  const user = { id: '42', email: 'student@example.test', role: 'student', displayName: 'Student', emailVerifiedAt: '2026-12-01T00:00:00Z' };
  await page.route('**/api/v1/auth/login', route => route.fulfill({ json: { user, tokens: { accessToken: 'diagnostic-test-token', refreshToken: 'diagnostic-refresh-token' } } }));
  await page.route('**/api/v1/auth/me', route => route.fulfill({ json: user }));
  await page.goto('/diagnostic?subject=physics&language=zh');
  await page.getByRole('button', { name: 'Sign in to start', exact: true }).click();
  await page.locator('input[type="email"]').fill('student@example.test');
  await page.locator('input[type="password"]').fill('Local-ui-test-123!');
  await page.locator('form button[type="submit"]').click();
  await expect(page).toHaveURL(/\/diagnostic\?subject=physics&language=zh/);
  await expect(page.getByLabel('Subject', { exact: true })).toHaveValue('physics');
  await expect(page.getByLabel('Question language')).toHaveValue('zh');
  expect(state.starts).toHaveLength(0);
});

test('diagnostic entry keeps all twenty diagnostic questions usable on each viewport', async ({ page }, testInfo) => {
  const state = await boot(page); state.sizing.count = 20; await page.goto('/diagnostic');
  await expect(page.getByText('Questions in this diagnostic: 20 questions')).toBeVisible();
  await page.getByRole('button', { name: 'Start free diagnostic', exact: true }).click();
  await expect(page.locator('.diagnostic-question-navigation button')).toHaveCount(20);
  await page.getByRole('button', { name: 'Question 20', exact: true }).click();
  await page.getByRole('button', { name: 'A 2', exact: true }).click();
  await expect.poll(() => state.answers['120']).toBe('A');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({ path: testInfo.outputPath('twenty-question-diagnostic.png'), fullPage: true });
  await page.reload();
  await expect(page.getByRole('button', { name: 'A 2', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Question 20', exact: false })).toHaveAttribute('aria-current', 'step');
});
