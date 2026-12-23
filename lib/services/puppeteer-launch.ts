import type { Browser } from 'puppeteer-core';
import { Logger } from '@/lib/logger';

const LOCAL_LAUNCH_ARGS = [
  '--no-sandbox',
  '--disable-setuid-sandbox',
  '--disable-dev-shm-usage',
  '--disable-gpu',
  '--disable-software-rasterizer',
  '--disable-extensions',
];

export function isServerlessBrowserRuntime(): boolean {
  return process.env.VERCEL === '1' || Boolean(process.env.AWS_LAMBDA_FUNCTION_VERSION);
}

export async function launchAnalyzerBrowser(timeoutMs = 30_000): Promise<Browser> {
  if (isServerlessBrowserRuntime()) {
    const chromium = await import('@sparticuz/chromium');
    const puppeteer = await import('puppeteer-core');
    const executablePath = await chromium.default.executablePath();

    return puppeteer.default.launch({
      args: chromium.default.args,
      executablePath,
      headless: true,
      timeout: timeoutMs,
    });
  }

  // Explicit local Chromium (CI/sandbox environments where Puppeteer's
  // bundled download is unavailable). Set PUPPETEER_PIPE=true for wrapper
  // binaries that require pipe transport instead of a websocket.
  const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  if (executablePath) {
    const puppeteer = await import('puppeteer-core');
    return puppeteer.default.launch({
      executablePath,
      headless: true,
      pipe: process.env.PUPPETEER_PIPE === 'true',
      args: LOCAL_LAUNCH_ARGS,
      timeout: timeoutMs,
    }) as unknown as Browser;
  }

  const puppeteer = await import('puppeteer');
  return puppeteer.default.launch({
    headless: true,
    args: LOCAL_LAUNCH_ARGS,
    timeout: timeoutMs,
  }) as unknown as Browser;
}

export async function probeAnalyzerBrowser(): Promise<boolean> {
  try {
    const browser = await launchAnalyzerBrowser(8_000);
    await browser.close();
    return true;
  } catch (error) {
    Logger.warn('Analyzer browser probe failed', { error });
    return false;
  }
}
