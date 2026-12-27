import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getPortfolioShowcase } from '@/lib/portfolio-showcase';

export const alt = 'Yotam Faraggi project case study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  // English for both languages: the image renderer does not lay out right-to-left text.
  const project = getPortfolioShowcase(slug, 'en');
  const [bold, medium] = await Promise.all([
    readFile(join(process.cwd(), 'public/fonts/Outfit-Bold.ttf')),
    readFile(join(process.cwd(), 'public/fonts/Outfit-Medium.ttf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: '64px 72px', background: project?.accentSoft ?? '#d3c8f6', color: '#1f2036',
          fontFamily: 'Outfit', fontWeight: 500,
        }}
      >
        <span style={{ fontSize: 32, fontWeight: 700 }}>Yotam Faraggi</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 128, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em' }}>
            {project?.title ?? 'Case study'}
          </span>
          <span style={{ marginTop: 26, fontSize: 32, lineHeight: 1.35, maxWidth: 980 }}>{project?.summary ?? ''}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Outfit', data: bold, weight: 700, style: 'normal' },
        { name: 'Outfit', data: medium, weight: 500, style: 'normal' },
      ],
    }
  );
}
