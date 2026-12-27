import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Yotam Faraggi, senior product engineer in Berlin';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const [portrait, bold, medium] = await Promise.all([
    readFile(join(process.cwd(), 'public/images/cv/yotam-studio-cv.png'), 'base64'),
    readFile(join(process.cwd(), 'public/fonts/Outfit-Bold.ttf')),
    readFile(join(process.cwd(), 'public/fonts/Outfit-Medium.ttf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', position: 'relative', color: '#1f2036', fontFamily: 'Outfit',
          backgroundImage: 'linear-gradient(115deg, #bff0df, #cfe0f8 34%, #d3c8f6 66%, #f6cfdf)',
        }}
      >
        <img src={`data:image/png;base64,${portrait}`} alt="" width={530} height={610}
          style={{ position: 'absolute', right: 40, bottom: 0 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 72, width: 720 }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 132, fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            <span>Yotam</span>
            <span>Faraggi</span>
          </div>
          <span style={{ marginTop: 34, fontSize: 40, fontWeight: 700 }}>Senior product engineer, Berlin</span>
          <span style={{ marginTop: 12, fontSize: 30, fontWeight: 500 }}>10+ years of production software</span>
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
