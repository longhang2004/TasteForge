/* global document, innerWidth, scrollY */
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { chromium } from '../inventory-workbench/tools/node_modules/playwright/index.mjs';
import AxeBuilder from '../inventory-workbench/tools/node_modules/@axe-core/playwright/dist/index.mjs';

const origin = new URL(process.argv[2] ?? 'http://127.0.0.1:4173').origin;
const output = process.argv[3];
assert(output, 'Pass a new evidence output directory');
await mkdir(output);
const started = performance.now();
const browser = await chromium.launch();
const gallery = origin + '/examples/template-library/';
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const report = {
  browser: browser.version(),
  scope: 'New gallery and landing, with entry smoke for reused demos',
  source: {},
  captures: [],
  checks: [],
  axe: [],
  pageErrors: [],
  externalRequests: [],
};
for (const file of [
  'index.html',
  'recipes.html',
  'library.css',
  'landing.html',
  'landing.css',
  'check.mjs',
]) {
  report.source[file] = sha256(await readFile(new URL(file, import.meta.url)));
}

async function check(name, action) {
  try {
    await action();
    report.checks.push({ name, pass: true });
  } catch (error) {
    report.checks.push({ name, pass: false, error: String(error) });
  }
}

async function pageAt(width) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
  });
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (new URL(url).origin === origin || url.startsWith('data:')) return route.continue();
    report.externalRequests.push(url);
    return route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(4500);
  page.on('pageerror', (error) => report.pageErrors.push(error.message));
  return { context, page };
}

async function capture(page, filename) {
  const position = await page.evaluate(() => ({
    width: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    scrollY,
    focus: document.activeElement?.id || document.activeElement?.tagName,
  }));
  const bytes = await page.screenshot({ path: path.join(output, filename), fullPage: false });
  report.captures.push({ filename, ...position, sha256: sha256(bytes) });
}

async function inspect(page, label) {
  await check(`${label} fits viewport`, async () => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  });
  await check(`${label} axe`, async () => {
    const { violations, incomplete } = await new AxeBuilder({ page }).analyze();
    report.axe.push({ label, violations, incomplete });
    assert.equal(violations.length, 0, violations.map((finding) => finding.id).join(', '));
  });
}

async function keyboardActivate(page, target) {
  for (let i = 0; i < 50; i++) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((el) => el === document.activeElement)) {
      assert(await target.evaluate((el) => el.matches(':focus-visible')));
      await page.keyboard.press('Enter');
      return;
    }
  }
  throw new Error('Target not reached through Tab');
}

try {
  for (const width of [320, 390, 1440]) {
    const { page, context } = await pageAt(width);
    await page.goto(gallery + 'landing.html');
    await page.evaluate(() => document.fonts.ready);
    await capture(page, `landing-${width}.png`);
    await inspect(page, `landing ${width}`);
    await check(`landing ${width} image and display font delivered`, async () => {
      assert(await page.locator('.art img').evaluate((el) => el.complete && el.naturalWidth > 0));
      assert(
        await page.evaluate(() =>
          [...document.fonts].some(
            (font) => font.family === 'Fraunces' && font.status === 'loaded',
          ),
        ),
      );
    });
    await check(`landing ${width} keyboard programme and visit`, async () => {
      await keyboardActivate(page, page.getByRole('link', { name: 'See the programme' }));
      assert.equal(await page.evaluate(() => document.activeElement.id), 'programme');
      assert.match(await page.locator('.schedule').innerText(), /11:30[\s\S]*14:00/);
      await capture(page, `programme-${width}.png`);
      await keyboardActivate(page, page.locator('summary'));
      assert(await page.getByText('Both programme sessions', { exact: false }).isVisible());
    });
    await context.close();
  }
  for (const width of [320, 390, 1440]) {
    const { page, context } = await pageAt(width);
    await page.goto(gallery);
    await page.evaluate(() => document.fonts.ready);
    await inspect(page, `gallery ${width}`);
    await capture(page, `gallery-${width}.png`);
    await check(`gallery ${width} six previews and recipes`, async () => {
      const cards = page.locator('article');
      assert.equal(await cards.count(), 6);
      for (const card of await cards.all()) {
        const img = card.locator('img');
        await img.scrollIntoViewIfNeeded();
        await img.evaluate((el) => el.decode());
        for (const link of await card.locator('.references a').all()) {
          const url = await link.evaluate((el) => el.href);
          assert((await context.request.get(url)).ok(), url);
        }
      }
    });
    await check(`gallery ${width} recipe destinations`, async () => {
      const recipes = await page.locator('article').evaluateAll((cards) =>
        cards.map((card) => ({
          family: card.id,
          href: card.querySelector('.references a').href,
          title: card.querySelector('h2').textContent,
        })),
      );
      const reader = await context.newPage();
      try {
        for (const { family, href, title } of recipes) {
          await reader.goto(href);
          const section = reader.locator('section:target');
          assert.equal(await section.count(), 1, href);
          assert.equal(await section.getAttribute('id'), family);
          assert.equal(await section.locator('h2').innerText(), title);
          assert(await section.locator('a[href]').count());
        }
        await inspect(reader, `recipes ${width}`);
      } finally {
        await reader.close();
      }
    });
    await page.reload();
    await check(`gallery ${width} keyboard disclosure`, async () => {
      const jump = page
        .getByRole('navigation', { name: 'Template families' })
        .getByRole('link', { name: 'Landing page' });
      await keyboardActivate(page, jump);
      assert.equal(new URL(page.url()).hash, '#landing');
      await keyboardActivate(page, page.locator('#landing summary'));
      assert(await page.locator('#landing details').evaluate((el) => el.open));
      await capture(page, `gallery-notes-${width}.png`);
      await inspect(page, `gallery notes ${width}`);
    });
    if (width === 1440) {
      const links = await page.locator('.actions a').evaluateAll((nodes) =>
        nodes.map((el) => ({
          url: el.href,
          expected: el.closest('article').querySelector('h2').textContent,
        })),
      );
      assert.equal(links.length, 10);
      for (const { url, expected } of links) {
        await check(`launch ${new URL(url).pathname}${new URL(url).search}`, async () => {
          assert((await page.goto(url)).ok());
          await page.getByRole('main').waitFor();
          if (expected === 'After the Fold') {
            const title = await page.getByRole('heading', { level: 1 }).innerText();
            assert.equal(title.replace(/\s+/g, ' ').trim(), expected);
          } else {
            await page.getByText(expected, { exact: false }).first().waitFor();
          }
        });
      }
    }
    await context.close();
  }
  await check('no browser errors or external requests', async () => {
    assert.deepEqual(report.pageErrors, []);
    assert.deepEqual(report.externalRequests, []);
  });
} finally {
  await browser.close();
  report.seconds = (performance.now() - started) / 1000;
  await writeFile(path.join(output, 'report.json'), JSON.stringify(report, null, 2) + '\n');
}

const failed = report.checks.filter((entry) => !entry.pass);
console.log(
  JSON.stringify({ checks: report.checks.length, failed, seconds: report.seconds }, null, 2),
);
if (failed.length) process.exitCode = 1;
