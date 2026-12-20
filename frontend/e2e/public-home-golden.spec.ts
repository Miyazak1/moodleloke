import { expect, test, type Page, type Route } from '@playwright/test';

function json(route: Route, body: unknown, status = 200) {
  return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
}

async function mockPublicHome(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem('cscalite.locale', 'zh-CN');
    window.localStorage.setItem('cscalite.localeSource', 'manual');
  });
  await page.route('**/api/v1/auth/refresh', (route) => json(route, { message: 'Unauthenticated' }, 401));
  await page.route((url) => url.pathname === '/api/v1/content/home', (route) => {
    const requestedLocale = new URL(route.request().url()).searchParams.get('locale') || 'zh-CN';
    return json(route, {
      items: [{
      key: 'home.hero',
      locale: 'zh-CN',
      requestedLocale,
      isFallback: requestedLocale !== 'zh-CN',
      title: '找到薄弱点，知道下一步练什么。',
      subtitle: 'CSCA 做题训练',
      body: {
        body: '模考、短题训练和错题复盘会沉淀为同一条学习路径。',
        proofPills: ['真实作答诊断', '三科专项训练', '错题回流验证']
      }
    }]
    });
  });
  await page.route((url) => url.pathname === '/api/v1/csca-special-practice/home-mini-mock', (route) => json(route, { message: 'Preview unavailable' }, 503));
}

test('keeps public SEO content visible until the application is ready', async ({ page }) => {
  await mockPublicHome(page);
  let releaseEntryModule: (() => void) | undefined;
  const entryModuleReleased = new Promise<void>((resolve) => { releaseEntryModule = resolve; });
  let markEntryRequested: (() => void) | undefined;
  const entryRequested = new Promise<void>((resolve) => { markEntryRequested = resolve; });
  await page.route('**/src/main.tsx*', async (route) => {
    markEntryRequested?.();
    await entryModuleReleased;
    await route.continue();
  });

  await page.goto('/', { waitUntil: 'commit' });
  await entryRequested;
  await expect(page.locator('#root > main')).toBeVisible();
  await expect(page.getByRole('heading', { name: '找到薄弱点，知道下一步练什么。' })).toBeVisible();

  releaseEntryModule?.();
  await expect(page.getByRole('heading', { name: '找到薄弱点，知道下一步练什么。' })).toBeVisible();
});

test('does not expose public SEO copy while a private route boots', async ({ page }) => {
  let releaseEntryModule: (() => void) | undefined;
  const entryModuleReleased = new Promise<void>((resolve) => { releaseEntryModule = resolve; });
  let markEntryRequested: (() => void) | undefined;
  const entryRequested = new Promise<void>((resolve) => { markEntryRequested = resolve; });
  await page.route('**/src/main.tsx*', async (route) => {
    markEntryRequested?.();
    await entryModuleReleased;
    await route.continue();
  });

  await page.goto('/agent', { waitUntil: 'commit' });
  await entryRequested;
  await expect(page.locator('html')).toHaveClass(/app-boot-private/);
  await expect(page.locator('#root > main')).toBeHidden();
  await expect(page.getByRole('heading', { name: '找到薄弱点，知道下一步练什么。' })).toBeHidden();
  await expect.poll(() => page.locator('#root').evaluate((element) => getComputedStyle(element, '::before').content)).toContain('CS');

  releaseEntryModule?.();
  await expect(page.locator('html')).not.toHaveClass(/app-boot-pending/);
});

test('keeps the current public page visible while the next route chunk loads', async ({ page }) => {
  await mockPublicHome(page);
  let releaseAboutModule: (() => void) | undefined;
  const aboutModuleReleased = new Promise<void>((resolve) => { releaseAboutModule = resolve; });
  let markAboutRequested: (() => void) | undefined;
  const aboutRequested = new Promise<void>((resolve) => { markAboutRequested = resolve; });
  await page.route('**/src/pages/PublicAboutPage.tsx*', async (route) => {
    markAboutRequested?.();
    await aboutModuleReleased;
    await route.continue();
  });

  await page.goto('/');
  const homeHeading = page.getByRole('heading', { name: '找到薄弱点，知道下一步练什么。' });
  await expect(homeHeading).toBeVisible();
  await page.locator('.public-home-footer').getByRole('button', { name: '关于 CSCAPilot 与 Holalobe' }).click();
  await aboutRequested;

  await expect(page).toHaveURL(/\/about$/);
  await expect(homeHeading).toBeVisible();
  await expect(page.locator('.app-loading-state')).toHaveCount(0);

  releaseAboutModule?.();
  await expect(page.getByRole('heading', { name: '关于 CSCAPilot' })).toBeVisible();
});

test('keeps public navigation, languages and distinct learning intents consistent', async ({ page }) => {
  await mockPublicHome(page); await page.goto('/');
  const hero = page.locator('[data-home-hero="diagnostic-and-agent"]');
  await expect(hero.getByRole('link', { name: '开始免费诊断', exact: true })).toBeInViewport();
  await expect(hero.getByRole('link', { name: '进入学习 Agent', exact: true })).toHaveAttribute('href', '/agent');
  const exams = page.locator('#exam-overview');
  await expect(exams.getByRole('heading', { name: '你需要考哪些科目？' })).toBeVisible();
  await expect(exams.locator('.home-csca-subject-grid article strong')).toHaveText(['数学', '物理', '化学']);
  await expect(exams.getByRole('link', { name: '开始免费诊断' })).toHaveAttribute('href', '/diagnostic');
  await expect(exams.getByRole('link', { name: '查看考试时间与报名信息' })).toHaveAttribute('href', '/csca-prep#exam-info');
  await expect(page.locator('.home-entry-steps')).toHaveCount(0);
  async function openLanguage() {
    const menu = page.locator('.learning-menu-toggle');
    if (await menu.isVisible() && await menu.getAttribute('aria-expanded') !== 'true') await menu.click();
    await page.locator('.learning-header .site-language-button').click();
  }
  await openLanguage(); await page.getByRole('menuitemradio', { name: /English/ }).click();
  await expect(hero.getByRole('link', { name: 'Start free diagnostic' })).toHaveAttribute('href', '/diagnostic');
  await expect.poll(() => page.locator('body').innerText()).not.toMatch(/[\u3400-\u9fff]/);
  await openLanguage(); await page.getByRole('menuitemradio', { name: /Tiếng Việt/ }).click();
  await expect(hero.getByRole('link', { name: 'Bắt đầu chẩn đoán miễn phí' })).toBeVisible();
  await expect.poll(() => page.locator('body').innerText()).not.toMatch(/[\u3400-\u9fff]/);
  await openLanguage(); await page.getByRole('menuitemradio', { name: /中文/ }).click();
  await page.locator('.public-home-footer').getByRole('button', { name: '关于 CSCAPilot 与 Holalobe' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { name: '关于 CSCAPilot' })).toBeVisible();
  await page.goto('/csca-prep');
  await expect(page.getByText('考试安排请在官方页面核实。')).toBeVisible();
  await expect.poll(() => page.locator('script#cscapilot-structured-data').textContent()).toContain('FAQPage');
});

test('keeps one shared navigation across public routes and browser history', async ({ page }) => {
  await page.route('**/api/v1/**', route => json(route, {}, 404));
  await mockPublicHome(page);
  await page.goto('/');
  const header = page.locator('.learning-header');
  async function openMenu() {
    const toggle = header.locator('.learning-menu-toggle');
    if (await toggle.isVisible() && await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click();
  }
  async function checkHeader(active?: string) {
    await expect(header).toHaveCount(1);
    const logo = header.locator('.learning-brand img');
    await expect(logo).toBeInViewport();
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) =>
      img.complete && img.naturalWidth > 0 && img.naturalHeight > 0
    )).toBe(true);
    await expect(header.locator('.learning-agent-link')).toHaveAttribute('href', '/agent');
    await expect(header.locator('.learning-agent-link')).toBeInViewport();
    await openMenu();
    await expect(header.locator('nav a')).toHaveText(['免费诊断', 'CSCA 考试介绍', '学习资源']);
    expect(await header.locator('nav a').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(['/diagnostic', '/csca-prep', '/agent?agentSection=resources']);
    if (active) await expect(header.locator('nav a[aria-current="page"]')).toHaveAttribute('href', active);
    else await expect(header.locator('nav a[aria-current="page"]')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  await checkHeader();
  await header.locator('a[href="/csca-prep"]').click();
  await expect(page.locator('.csca-prep-main')).toBeVisible();
  await checkHeader('/csca-prep');
  await header.locator('a[href="/diagnostic"]').click();
  await expect(page.locator('.diagnostic-page')).toBeVisible();
  await checkHeader('/diagnostic');
  await page.goBack();
  await expect(page.locator('.csca-prep-main')).toBeVisible();
  await checkHeader('/csca-prep');
  await page.goto('/about');
  await expect(page.locator('.public-about-main')).toBeVisible();
  await checkHeader();
  await header.locator('.learning-brand').click();
  await expect(page.locator('[data-home-hero="diagnostic-and-agent"]')).toBeVisible();
  await checkHeader();
  await page.goto('/auth?mode=login&redirect=%2Fdiagnostic');
  await checkHeader();
});
