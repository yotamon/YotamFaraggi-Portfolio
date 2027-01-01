import { Archivo, Frank_Ruhl_Libre, Fredoka, Heebo, IBM_Plex_Sans, IBM_Plex_Sans_Hebrew, Karantina, Plus_Jakarta_Sans, Secular_One, Syne } from 'next/font/google';
import localFont from 'next/font/local';

/*
 * Each case study is set in its product's own typeface. None of these are preloaded: the
 * seven stories share one route, so a preload would download every family on every page. The
 * metric fallbacks are off because they are Arial, which would claim Hebrew text before the
 * Hebrew face gets a chance.
 */
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--f-jakarta', display: 'swap', preload: false, adjustFontFallback: false });
const heebo = Heebo({ subsets: ['hebrew'], variable: '--f-heebo', display: 'swap', preload: false, adjustFontFallback: false });
const barlow = localFont({ src: './barlow-condensed-black-italic.woff2', variable: '--f-barlow', weight: '900', style: 'italic', display: 'swap', preload: false, adjustFontFallback: false });
const karantina = Karantina({ subsets: ['hebrew'], weight: '700', variable: '--f-karantina', display: 'swap', preload: false, adjustFontFallback: false });
const plex = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-plex', display: 'swap', preload: false, adjustFontFallback: false });
const plexHebrew = IBM_Plex_Sans_Hebrew({ subsets: ['hebrew'], weight: ['400', '500', '600'], variable: '--f-plex-he', display: 'swap', preload: false, adjustFontFallback: false });
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f-archivo', display: 'swap', preload: false, adjustFontFallback: false });
const fredoka = Fredoka({ subsets: ['hebrew', 'latin'], axes: ['wdth'], variable: '--f-fredoka', display: 'swap', preload: false, adjustFontFallback: false });
const syne = Syne({ subsets: ['latin'], variable: '--f-syne', display: 'swap', preload: false, adjustFontFallback: false });
const secular = Secular_One({ subsets: ['hebrew'], weight: '400', variable: '--f-secular', display: 'swap', preload: false, adjustFontFallback: false });
const frank = Frank_Ruhl_Libre({ subsets: ['hebrew', 'latin'], variable: '--f-frank', display: 'swap', preload: false, adjustFontFallback: false });

export const storyFonts: Record<string, string> = {
  starlinker: `${jakarta.variable} ${heebo.variable}`,
  pileheads: `${barlow.variable} ${karantina.variable}`,
  rightflow: `${plex.variable} ${plexHebrew.variable}`,
  'cartshift-studio': `${archivo.variable} ${fredoka.variable}`,
  ensemblis: `${syne.variable} ${secular.variable}`,
  'faraggi-family': frank.variable,
};
