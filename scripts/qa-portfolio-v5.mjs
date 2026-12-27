#!/usr/bin/env node
/**
 * On-demand browser smoke checks for Portfolio V5.
 * Uses dependencies already included in CartShift. Does not deploy or mutate data.
 * Usage:
 *   PORTFOLIO_V5_BASE_URL=https://cart-shift.com node scripts/qa-portfolio-v5.mjs
 *   PORTFOLIO_V5_BASE_URL=http://localhost:3000 V5_QA_SCREENSHOTS=1 node scripts/qa-portfolio-v5.mjs
 */
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import { mkdir } from 'node:fs/promises';

const base = (process.env.PORTFOLIO_V5_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const screenshots = process.env.V5_QA_SCREENSHOTS === '1';
const output = './tmp/yotam-qa';
const cases = [
  { locale: 'en', page: '', width: 390, height: 844, mobile: true },
  { locale: 'en', page: '', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: '', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'work', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'work', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: 'work', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: 'work/starlinker', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: 'work/rightflow', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: 'work/wakemyway', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'work/cartshift-studio', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'work/ensemblis', width: 1440, height: 900, mobile: false },
  { locale: 'en', page: 'work/starlinker', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'work/pileheads', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: 'work/pileheads', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'work/wakemyway', width: 1440, height: 900, mobile: false },
  { locale: 'en', page: 'work/rightflow', width: 390, height: 844, mobile: true },
  { locale: 'he', page: 'work/cartshift-studio', width: 1440, height: 900, mobile: false },
  { locale: 'he', page: 'work/ensemblis', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'experience', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'experience', width: 1440, height: 900, mobile: false },
  { locale: 'en', page: 'about', width: 390, height: 844, mobile: true },
  { locale: 'en', page: 'about', width: 1440, height: 900, mobile: false },
  { locale: 'en', page: 'contact', width: 390, height: 844, mobile: true },
  { locale: 'he', page: 'work', width: 390, height: 844, mobile: true },
  { locale: 'he', page: 'experience', width: 390, height: 844, mobile: true },
  { locale: 'he', page: 'about', width: 390, height: 844, mobile: true },
  { locale: 'he', page: 'contact', width: 390, height: 844, mobile: true },
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function main() {
  if (screenshots) await mkdir(output, { recursive: true });
  const browser = await puppeteer.launch({
    args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader'],
    executablePath: process.env.CHROMIUM_PATH || await chromium.executablePath(),
    headless: true,
  });
  const failures = [];
  try {
    for (const test of cases.filter(test => process.env.V5_QA_WORK_ONLY !== '1' || test.page === 'work' || test.page.startsWith('work/'))) {
      const path = (test.locale === 'he' ? '/he' : '') + (test.page ? '/' + test.page : '') || '/';
      const name = test.locale + '-' + (test.page || 'home').replaceAll('/', '-') + '-' + (test.mobile ? 'mobile' : 'desktop');
      // A saved language preference redirects unprefixed URLs, so each case starts without cookies.
      // Separate browser contexts are not an option: this Chromium build runs in a single process.
      const page = await browser.newPage();
      await browser.deleteCookie(...await browser.cookies());
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.setDefaultTimeout(8_000);
      if (test.page === 'work' || test.page.startsWith('work/')) {
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      }
      await page.setViewport({ width: test.width, height: test.height, isMobile: test.mobile, hasTouch: test.mobile, deviceScaleFactor: 1 });
      try {
        const response = await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 30_000 });
        assert(response && [200, 304].includes(response.status()), name + ': bad HTTP status ' + response?.status());
        assert(await page.$('h1'), name + ': missing h1');
        // Indexing is opt-in per deployment (NEXT_PUBLIC_ALLOW_INDEXING), so only assert it when asked.
        if (process.env.V5_QA_EXPECT_INDEXED === '1') {
          assert(!(await page.$('meta[name="robots"][content*="noindex"]')), name + ': personal portfolio unexpectedly noindex');
        }
        const canonical = await page.$eval('link[rel="canonical"]', element => element.getAttribute('href'));
        assert(canonical?.endsWith(path === '/' ? '' : path), name + ': wrong canonical URL ' + canonical);
        if (test.page === 'work' || test.page.startsWith('work/')) {
          const dir = await page.$eval('main', element => element.getAttribute('dir'));
          assert(dir === (test.locale === 'he' ? 'rtl' : 'ltr'), name + ': wrong reading direction');
          await page.evaluate(async () => {
            await document.fonts.ready;
            for (const img of document.querySelectorAll('main img')) img.loading = 'eager';
          });
          await page.waitForFunction(() => Array.from(document.querySelectorAll('main img')).every(img => img.complete), { timeout: 15000 });
          const broken = await page.evaluate(() => Array.from(document.querySelectorAll('main img')).filter(img => img.naturalWidth === 0).map(img => img.getAttribute('src')));
          assert(broken.length === 0, name + ': broken evidence images: ' + broken.join(', '));
        }
        const width = await page.evaluate(() => document.documentElement.scrollWidth);
        assert(width <= test.width + 1, name + ': horizontal overflow ' + width + ' > ' + test.width);
        if (test.page === 'work') {
          assert((await page.$$('.yf-exhibit')).length === 6, name + ': expected six product exhibits');
          assert((await page.$$('.yf-exhibit .yf-shot--main img')).length === 6, name + ': missing product evidence');
          assert(await page.$('[data-work-project="pileheads"] a[href="https://pileheads.com/play"]'), name + ': missing direct play link');
        }
        if (test.page?.startsWith('work/')) {
          const story = await page.$('main[data-project]');
          assert(story, name + ': bespoke project story not rendered');
          const storySlug = await page.$eval('main[data-project]', node => node.getAttribute('data-project'));
          assert(storySlug === test.page.split('/')[1], name + ': wrong project story: ' + storySlug);
          assert(await page.$('main[data-project] h1'), name + ': project headline missing');
          assert(await page.$('main[data-project] img'), name + ': project visual missing');
          assert((await page.$$('main[data-project] > section')).length >= 4, name + ': incomplete unique story sections');
          assert(!(await page.$('.v5-case-study')), name + ': generic replacement template should not render');
          if (['rightflow', 'wakemyway', 'cartshift-studio', 'ensemblis'].includes(storySlug)) {
            const proof = '[data-interactive-proof="' + storySlug + '"]';
            assert(await page.$(proof), name + ': missing interactive illustration');
            await page.click(proof + ' [data-proof-action]');
            if (storySlug === 'rightflow') assert(await page.$(proof + ' [data-proof-action]:disabled'), name + ': comparison did not run');
            if (storySlug === 'wakemyway') assert(await page.$(proof + ' [data-proof-action][aria-pressed="true"]'), name + ': network switch failed');
            if (storySlug === 'cartshift-studio') assert(await page.$(proof + ' li:nth-child(2)[aria-current="step"]'), name + ': workflow did not advance');
            if (storySlug === 'ensemblis') assert(await page.$(proof + ' [role="progressbar"][aria-valuenow="1"]'), name + ': checklist progress failed');
          }
          if (storySlug === 'starlinker') {
            await page.click('[data-interactive-proof="starlinker"] button:nth-child(2)');
            assert(await page.waitForSelector('[data-interactive-proof="starlinker"] button:nth-child(2)[aria-pressed="true"]'), name + ': graph illustration failed');
          }
          if (storySlug === 'pileheads') {
            await page.click('[data-interactive-proof="pileheads"] [data-proof-action]');
            assert(await page.$('[data-interactive-proof="pileheads"] [data-proof-action]:disabled'), name + ': rule illustration failed');
          }
        }
        if (test.page === 'about') {
          const portrait = await page.$('.yf-about-portrait img');
          assert(portrait, name + ': About portrait is missing');
          const img = await page.$eval('.yf-about-portrait img', el => ({
            src: el.getAttribute('src'),
            alt: el.getAttribute('alt'),
          }));
          assert(img.src?.includes('yotam-studio-cv.png') || img.src?.includes('yotam-studio-cv'),
            name + ': wrong portrait asset');
          assert(img.alt?.includes(test.locale === 'he' ? 'יותם' : 'Yotam'),
            name + ': portrait accessibility label missing');
        }
        if (test.page === 'experience') {
          const counts = await page.evaluate(() => ({
            recent: document.querySelectorAll('.yf-jobs:not(.yf-jobs--earlier) .yf-job').length,
            earlier: document.querySelectorAll('.yf-jobs--earlier .yf-job').length,
            skills: document.querySelectorAll('.yf-skill-list dt').length,
            pdf: !!document.querySelector('.yf-exp-intro a[download]'),
          }));
          assert(counts.recent === 3, name + ': expected 3 detailed recent roles');
          assert(counts.earlier === 6, name + ': expected 6 earlier roles');
          assert(counts.skills === 6, name + ': expected 6 skill families');
          assert(counts.pdf, name + ': missing CV download');
        }
        if (!test.page) {
          await page.waitForSelector('#yf-title', { visible: true });
          assert(await page.$('a[href$="/work"]'), name + ': missing work link');
          assert(await page.$('a[href$="/about"]'), name + ': missing about link');
          assert((await page.$$('.yf-project, .yf-more li')).length === 6, name + ': expected six projects');
          assert((await page.$$('.yf-project .yf-shot--main img')).length === 3, name + ': missing product previews');
          assert(await page.$('a[href$="/work/starlinker"]'), name + ': missing canonical case study link');
          // Regression: global heading colors must never disappear against
          // editorial dark and light surfaces (also check WebKit text fill).
          const headlineContrasts = await page.evaluate(() => {
            const selectors = [
              ['#yf-career-title', '.yf-page'],
              ['#yf-work-title', '.yf-work'],
              ...Array.from({ length: 3 }, (_, i) => ['.yf-project:nth-child(' + (i + 1) + ') h3', '.yf-work']),
              ['#yf-decisions-title', '.yf-page'],
            ];
            const channels = value => {
              const match = value.match(/rgba?\(([^)]+)\)/);
              if (!match) return null;
              return match[1].split(/[,\s]+/).slice(0, 3).map(Number);
            };
            const luminance = rgb => rgb
              .map(channel => {
                const srgb = channel / 255;
                return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
              })
              .reduce((sum, component, i) => sum + component * [0.2126, 0.7152, 0.0722][i], 0);
            return selectors.map(([headingSelector, surfaceSelector]) => {
              const heading = document.querySelector(headingSelector);
              const surface = document.querySelector(surfaceSelector);
              if (!heading || !surface) return { headingSelector, ratio: 0, error: 'missing node' };
              const computed = getComputedStyle(heading);
              const ink = channels(computed.webkitTextFillColor || computed.color);
              const background = channels(getComputedStyle(surface).backgroundColor);
              if (!ink || !background) return { headingSelector, ratio: 0, error: 'unrecognized color' };
              const a = luminance(ink);
              const b = luminance(background);
              return {
                headingSelector,
                ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
              };
            });
          });
          for (const { headingSelector, ratio, error } of headlineContrasts) {
            assert(ratio >= 4.5,
              name + ': invisible heading ' + headingSelector +
              ' (contrast ' + ratio.toFixed(2) + ', expected >= 4.5)' +
              (error ? ' ' + error : ''));
          }
          const canvas = await page.$('.v5-fluid-canvas');
          assert(canvas, name + ': missing procedural artwork canvas');
          await page.waitForFunction(() => document.querySelector('.v5-fluid-canvas')?.dataset.rendered === 'true',
            { timeout: 7_000 }).catch(() => null);
          const rendering = await page.evaluate(() => !!document.querySelector('.v5-fluid-canvas')?.dataset.rendered);
          const fallbackVisible = await page.evaluate(() => getComputedStyle(document.querySelector('.v5-fluid-fallback')).opacity !== '0');
          assert(rendering || fallbackVisible, name + ': neither WebGL nor fallback artwork is visible');
        }
        if (name === 'en-home-mobile') {
          await page.click('.yf-menu-toggle');
          assert(await page.evaluate(() => document.querySelector('dialog.yf-menu')?.open), 'native dialog did not open');
          const focusInDialog = await page.evaluate(() => document.querySelector('dialog.yf-menu').contains(document.activeElement));
          assert(focusInDialog, 'modal did not receive keyboard focus');
          await page.keyboard.press('Escape');
          assert(await page.evaluate(() => !document.querySelector('dialog.yf-menu')?.open), 'Escape did not dismiss the modal');
          const focusedTrigger = await page.evaluate(() => document.activeElement?.classList.contains('yf-menu-toggle'));
          assert(focusedTrigger, 'focus did not return to menu trigger');
          const pauseLabel = () => page.$eval('.yf-hero-pause', button => button.getAttribute('aria-label'));
          await page.$eval('.yf-hero-pause', button => button.click());
          await page.waitForFunction(() => document.querySelector('.yf-hero-pause').getAttribute('aria-label') === 'Resume motion');
          await page.$eval('.yf-hero-pause', button => button.click());
          await page.waitForFunction(() => document.querySelector('.yf-hero-pause').getAttribute('aria-label') === 'Pause motion');
          assert(await pauseLabel() === 'Pause motion', 'motion resume failed');
        }
        if (screenshots) {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          await page.screenshot({ path: output + '/' + name + '.png', fullPage: test.page === 'work' || test.page.startsWith('work/') });
        }
        if (name === 'en-home-desktop' && process.env.V5_QA_SKIP_MOTION !== '1') {
          await page.click('.yf-nav a[href$="/work"]');
          const wipe = await page.$eval('.v5-transition-wipe', node =>
            node.classList.contains('v5-transition-wipe--cover'));
          assert(wipe, 'portfolio page transition did not start');
          await page.waitForFunction(() => location.pathname.endsWith('/work'),
            { timeout: 20_000 });
          await page.waitForFunction(() => document.querySelector('.v5-transition-wipe')
            ?.classList.contains('v5-transition-wipe--idle'), { timeout: 5_000 });
          await page.waitForSelector('.yf-exhibit', { timeout: 8_000 });
          assert((await page.evaluate(() => document.querySelectorAll('.yf-exhibit').length)) > 0,
            'portfolio page transition did not reveal the destination');
        }
        if (name === 'he-work-desktop' || name === 'he-work-starlinker-desktop') {
          // Regression: a saved Hebrew preference must not send the English link back to Hebrew.
          await page.click('.yf-language');
          await page.waitForFunction(path => location.pathname === path &&
            document.querySelector('main')?.getAttribute('dir') === 'ltr',
            { timeout: 15_000 }, '/' + test.page);
        }
        assert(errors.length === 0, name + ': uncaught errors: ' + errors.join(', '));
        console.log('PASS ' + name + ' HTTP ' + response.status() + ' / width ' + width + 'px');
      } catch (error) {
        if (screenshots) await page.screenshot({ path: output + '/' + name + '-failure.png', fullPage: true }).catch(() => null);
        failures.push({ page: name, error: error.message });
        console.error('FAIL ' + name + ': ' + error.message);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  } else {
    console.log('Portfolio V5: all checks passed.');
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
