/* global document, navigator, scrollY, innerWidth */
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import AxeBuilder from '../examples/inventory-workbench/tools/node_modules/@axe-core/playwright/dist/index.mjs';
import { chromium } from '../examples/inventory-workbench/tools/node_modules/playwright/index.mjs';

const base = new URL(process.env.TASTEFORGE_SITE_URL ?? 'http://127.0.0.1:4181');
const landing = new URL(process.env.TASTEFORGE_SITE_PATH ?? '/site/', base);
const output = resolve(process.argv[2] ?? '.tmp/site-check');
const names = ['Northline Stockroom', 'Kiln Notes', 'Bench Notes', 'Form Index'];
const browser = await chromium.launch();
const report = { browser: browser.version(), viewports: [], demos: [], clipboard: {} };
const started = performance.now();

await mkdir(output, { recursive: true });
try {
  for (const width of [1440, 390, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const result = { width, failures: [], states: [] };
    report.viewports.push(result);
    page.on('pageerror', (error) => result.failures.push(error.message));
    page.on('requestfailed', (request) => result.failures.push(request.url()));
    page.on('response', (response) => {
      if (response.status() >= 400) result.failures.push(response.url());
    });
    await page.goto(landing.href);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    assert.ok(
      await page.evaluate(() =>
        [...document.fonts].some(
          (font) => font.family === 'Newsreader' && font.status === 'loaded',
        ),
      ),
    );
    const selected = page.locator('.proof:visible');
    const radio = page.getByRole('radio');
    assert.equal(await radio.count(), 4);
    await page.screenshot({
      path: resolve(output, `entry-${width}.png`),
      fullPage: width === 1440,
    });
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
    await radio.nth(0).focus();

    for (const [index, name] of names.entries()) {
      assert.equal(await selected.count(), 1);
      assert.equal(await selected.locator('.case-title').innerText(), name);
      assert.equal(
        await radio.nth(index).getAttribute('value'),
        await selected.getAttribute('data-proof'),
      );
      assert.ok(await radio.nth(index).isChecked());
      assert.ok(await radio.nth(index).evaluate((input) => input.matches(':focus-visible')));
      const images = selected.locator('img');
      assert.equal(await images.count(), 2);
      const sizes = await images.evaluateAll(async (elements) =>
        Promise.all(
          elements.map(async (image) => {
            await image.decode();
            return [image.naturalWidth, image.naturalHeight];
          }),
        ),
      );
      assert.deepEqual(sizes[0], sizes[1]);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      const { violations, incomplete } = await new AxeBuilder({ page }).analyze();
      result.states.push({
        name,
        hasOverflow,
        violations,
        needsManualReview: incomplete.map(({ id, nodes }) => ({
          id,
          targets: nodes.map(({ target }) => target),
        })),
      });
      if (width === 1440) {
        for (const href of await selected
          .locator('a')
          .evaluateAll((links) => links.map((link) => link.href))) {
          const demo = await context.newPage();
          const response = await demo.goto(href);
          const banner = demo.getByRole('heading', { level: 1 }).first();
          await banner.waitFor();
          assert.ok(response.ok(), href);
          assert.ok((await demo.locator('body').textContent()).includes(name), href);
          const url = new URL(href);
          report.demos.push({
            case: url.searchParams.get('case'),
            condition: url.searchParams.get('condition'),
            status: response.status(),
            name,
          });
          await demo.close();
        }
      }
      if (index < names.length - 1) {
        await page.keyboard.press('ArrowRight');
        if (index === 0 && width === 390) {
          result.naturalSwitch = await page.evaluate(() => ({
            scrollY,
            focused: document.activeElement.value,
          }));
          await page.screenshot({ path: resolve(output, 'switch-focus-390.png') });
        }
      }
    }
    const start = page.getByRole('link', { name: 'Get TasteForge', exact: true });
    await start.focus();
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#start');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'start');
    if (width === 1440) {
      const hrefs = await page.locator('a').evaluateAll((links) => links.map((link) => link.href));
      for (const href of new Set(hrefs)) {
        if (new URL(href).origin === landing.origin) {
          assert.ok((await context.request.get(href)).ok(), href);
        }
      }
    }
    assert.deepEqual(result.failures, []);
    await context.close();
  }

  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  await page.goto(new URL('#start', landing).href);
  await page.getByRole('button', { name: 'Copy commands' }).click();
  await page.getByText('Commands copied.', { exact: true }).waitFor();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    await page.locator('#commands').textContent(),
  );
  report.clipboard.success = true;
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: () => Promise.reject(new Error('Clipboard permission denied')),
    });
  });
  await page.reload();
  await page.getByRole('button', { name: 'Copy commands' }).click();
  await page.getByText('Select the commands to copy them manually.', { exact: true }).waitFor();
  assert.match(await page.locator('#commands').textContent(), /pnpm tasteforge --help/);
  report.clipboard.recovery = true;
  await context.close();

  const noScript = await browser.newPage({ javaScriptEnabled: false });
  await noScript.goto(landing.href);
  await noScript.getByText('Reading', { exact: true }).click();
  assert.equal(await noScript.locator('.proof:visible .case-title').innerText(), 'Bench Notes');
  assert.equal(await noScript.getByRole('button', { name: 'Copy commands' }).count(), 0);
  report.galleryWithoutScript = true;
  assert.ok(
    report.viewports.every(({ states }) =>
      states.every(({ hasOverflow, violations }) => !hasOverflow && violations.length === 0),
    ),
  );
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.error = String(error);
  throw error;
} finally {
  report.elapsedSeconds = Number(((performance.now() - started) / 1000).toFixed(2));
  await browser.close();
  await writeFile(resolve(output, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(resolve(output, 'report.json'));
}
