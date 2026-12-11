import { test, expect } from '@playwright/test';

test('P0 English public journey uses honest dates and a private-data-free UCAC handoff', async ({ page }, testInfo) => {
  await page.addInitScript(() => {
    localStorage.setItem('moodlelike.locale', 'en');
    localStorage.setItem('moodlelike.localeSource', 'manual');
  });
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/v1/content/home') return route.fulfill({ json: { items: [{ key: 'csca.exam.schedule', locale: 'zh-CN', requestedLocale: 'en', isFallback: true, body: { nextExamDate: '2026-06-27', lastVerifiedAt: '', regularScheduleText: '尚未翻译的考试说明' } }] } });
    return route.fulfill({ status: path.includes('auth') ? 401 : 200, json: path.includes('auth') ? { message: 'Unauthenticated' } : { items: [] } });
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const handoff = page.locator('.application-handoff');
  await expect(handoff.getByRole('link')).toHaveCount(1);
  const link = handoff.getByRole('link');
  await expect(link).toHaveAttribute('href', /https:\/\/ucac.cn\/\?utm_source=cscapilot.*utm_content=home/);
  await expect.poll(() => page.locator('body').innerText()).not.toMatch(/[\u3400-\u9fff]/);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await handoff.scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath('english-handoff.png') });
  await page.goto('/csca-prep');
  await expect(page.getByText('Awaiting official announcement')).toBeVisible();
  await expect.poll(() => page.locator('body').innerText()).not.toMatch(/[\u3400-\u9fff]/);
  await expect(page.getByText(/June 27/)).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({ path: testInfo.outputPath('english-prep.png'), fullPage: true });
  await page.goto('/about');
  await expect(page.locator('.application-handoff a')).toHaveAttribute('href', /utm_content=about/);
  await expect.poll(() => page.locator('body').innerText()).not.toMatch(/[\u3400-\u9fff]/);
});
