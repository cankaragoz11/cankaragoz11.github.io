import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const file = (name) => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

// Every error on the page fails the test: script errors and files of ours that do not load.
let errors;
test.beforeEach(async ({ page, baseURL }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.url().startsWith(baseURL) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  // the fonts come from Google; the page has to work without them
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
});
test.afterEach(() => expect(errors).toEqual([]));

const calm = (page) => page.emulateMedia({ reducedMotion: 'reduce' });
const card = (page) => page.locator('#panel');
const inserted = (page, name) => expect(page.locator('#pTitle')).toHaveText(name);

test('every project opens with its text, picture and links in both languages', async ({ page }) => {
  test.slow();
  await calm(page);
  for (const lang of ['en', 'tr']) {
    await page.goto('/');
    // phones show only the button for the other language
    const button = page.locator(`[data-lang="${lang}"][aria-pressed="false"]`);
    if (await button.count()) await button.click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await page.locator('#listBtn').click();
    const names = (await page.locator('.plist__name').allTextContents()).map((n) => n.replace(' ★', ''));
    expect(names.length).toBeGreaterThan(10);
    await page.locator('.plist__name').first().click();
    for (const [i, name] of names.entries()) {
      await inserted(page, name);
      await expect(page.locator('#pCount')).toHaveText(`${i + 1} / ${names.length}`);
      for (const id of ['pTag', 'pDesc', 'pHardT', 'pHard']) {
        expect((await page.locator('#' + id).textContent()).trim(), `${name} ${id}`).toMatch(/^(?!undefined).{3,}/);
      }
      expect(await page.locator('#pActions a').count(), name).toBeGreaterThan(0);
      const img = page.locator('#pShot img');
      if (await img.count()) await expect.poll(() => img.evaluate((x) => x.complete && x.naturalWidth)).toBeGreaterThan(0);
      if (i < names.length - 1) await page.locator('#pNext').click();
    }
  }
});

test('the arrow keys pick a cartridge, Enter plugs it in and Esc ejects it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'phones have no arrow keys');
  await page.goto('/');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(card(page)).toBeVisible();
  const first = await page.locator('#pTitle').textContent();
  expect(new URL(page.url()).hash).not.toBe('');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#pTitle')).not.toHaveText(first);
  await expect(page.locator('#piko')).not.toHaveClass(/busy/);
  await page.waitForTimeout(100);
  await page.keyboard.press('Escape');
  await expect(card(page)).toBeHidden();
  await expect.poll(() => new URL(page.url()).hash).toBe('');
});

test('a link with a project name opens that project', async ({ page }) => {
  await page.goto('/#sunseat');
  await inserted(page, 'Sunseat');
});

test('the list can be narrowed to one kind', async ({ page }) => {
  await page.goto('/');
  await page.locator('#listBtn').click();
  const all = await page.locator('.plist__name').count();
  await page.locator('#lFilter [data-kind="glasses"]').click();
  const some = await page.locator('.plist__name').count();
  expect(some).toBeGreaterThan(0);
  expect(some).toBeLessThan(all);
});

test('motion can be reduced, and the choice is remembered', async ({ page }) => {
  const moving = () => page.locator('.cart__float').first().evaluate((x) => getComputedStyle(x).animationName);
  await page.goto('/');
  expect(await moving()).not.toBe('none');
  await page.locator('#brand').click();
  await page.locator('#calm').click();
  await expect(page.locator('#calm')).toHaveAttribute('aria-pressed', 'true');
  expect(await moving()).toBe('none');
  await page.reload();
  expect(await moving()).toBe('none');
  await page.locator('#brand').click();
  await page.locator('#calm').click();
  expect(await moving()).not.toBe('none');
});

test('the system setting for reduced motion is followed', async ({ page }) => {
  await calm(page);
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/calm/);
});

test('nothing is cut off at the side', async ({ page }) => {
  await page.goto('/#pota');
  await inserted(page, 'Pota');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('a missing address shows the 404 page', async ({ page }) => {
  const url = '/no-such-page';
  await page.goto(url);
  await expect(page).toHaveTitle(/not found|bulunamadı/i);
  expect(errors.splice(0)).toEqual([expect.stringContaining('404')]);
});

test('what search engines read is valid and complete', async ({ page }) => {
  await page.goto('/');
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(data.mainEntity['@type']).toBe('Person');
  const sites = [...file('portfolyo.html').matchAll(/site: '(https:\/\/cankaragoz11\.github\.io\/[^']+)'/g)].map((m) => m[1]);
  expect(sites.length).toBeGreaterThan(8);
  for (const s of sites) expect(file('sitemap.xml')).toContain(`<loc>${s}</loc>`);
});
