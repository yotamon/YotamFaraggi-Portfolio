import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { basePath, siteUrl } from '@/config/site';

// A self-contained static page: its own scripts, styles and photographs live in
// public/faraggi-family. It is rendered once at build time, so the configured
// origin and base path are filled in and no file is read at runtime.
export const dynamic = 'force-static';

export function GET() {
  const template = readFileSync(join(process.cwd(), 'content/faraggi-family/index.html'), 'utf8');
  const html = template.replaceAll('{{base}}', basePath).replaceAll('{{site}}', siteUrl);
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
