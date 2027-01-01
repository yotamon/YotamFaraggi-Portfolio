import { siteUrl } from '@/config/site';

export type PortfolioLocale = 'en' | 'he';

export type ShowcaseMedia = {
  src: string;
  alt: string;
  caption: string;
  label: string;
  aspect?: 'wide' | 'portrait';
  contain?: boolean;
};

export type PortfolioShowcaseProject = {
  slug: string;
  number: string;
  title: string;
  descriptor: string;
  year: string;
  updatedAt: string;
  status?: string;
  summary: string;
  audience: string;
  role: string;
  technologies: string[];
  highlights: string[];
  accent: string;
  accentSoft: string;
  hero: ShowcaseMedia | null;
  gallery: ShowcaseMedia[];
  liveUrl?: string;
  repositoryUrl?: string;
};

type LocalizedProject = {
  base: Omit<PortfolioShowcaseProject, 'summary' | 'audience' | 'role' | 'highlights' | 'hero' | 'gallery' | 'descriptor' | 'status'> & {
    media: {
      en: { hero: ShowcaseMedia | null; gallery: ShowcaseMedia[] };
      he?: { hero: ShowcaseMedia | null; gallery: ShowcaseMedia[] };
    };
  };
  en: Pick<PortfolioShowcaseProject, 'descriptor' | 'summary' | 'audience' | 'role' | 'highlights' | 'status'>;
  he: Pick<PortfolioShowcaseProject, 'descriptor' | 'summary' | 'audience' | 'role' | 'highlights' | 'status'>;
};

export const portfolioShowcaseOrder = [
  'starlinker',
  'pileheads',
  'rightflow',
  'wakemyway',
  'cartshift-studio',
  'ensemblis',
  'faraggi-family',
] as const;

const portfolioShowcaseRank = new Map<string, number>(
  portfolioShowcaseOrder.map((slug, index) => [slug, index])
);

const wakeQaScreens = [
  { src: '/images/cv/portfolio/wake-tonight-with-navigation.webp',
    en: { label: 'Tonight', alt: 'The next alarm and morning plan are visible together.' },
    he: { label: 'הלילה', alt: 'השעון הבא ותוכנית הבוקר מופיעים יחד.' } },
  { src: '/images/cv/portfolio/wake-tonight-empty.webp',
    en: { label: 'Night-before setup', alt: 'The starting screen before an alarm is scheduled.' },
    he: { label: 'הכנה ללילה', alt: 'מסך הפתיחה לפני תזמון שעון מעורר.' } },
  { src: '/images/cv/portfolio/wake-alarm-editor-configured.webp',
    en: { label: 'Weekly schedule', alt: 'The native alarm editor shows the time, repeat days, and wake sound.' },
    he: { label: 'לוח השכמה שבועי', alt: 'עורך השעון מציג את השעה, ימי החזרה וצליל ההשכמה.' } },
  { src: '/images/cv/portfolio/wake-wake-oriented.webp',
    en: { label: 'Morning prompt', alt: 'The wake session shows a cue and the first action for the morning.' },
    he: { label: 'הנחיית בוקר', alt: 'מסך ההשכמה מציג תזכורת ואת הפעולה הראשונה לבוקר.' } },
  { src: '/images/cv/portfolio/wake-wake-complete.webp',
    en: { label: 'Wake complete', alt: 'The completed wake session shows the morning start time.' },
    he: { label: 'השכמה הושלמה', alt: 'מסך הסיום מציג את שעת תחילת הבוקר.' } },
  { src: '/images/cv/portfolio/wake-alarms-overview.webp',
    en: { label: 'Alarm list', alt: 'An overview of the demo alarms, schedules, and readiness.' },
    he: { label: 'רשימת שעונים', alt: 'סקירה של שעוני הדוגמה, זמני החזרה ומצב המוכנות.' } },
  { src: '/images/cv/portfolio/wake-insights-populated.webp',
    en: { label: 'Morning check-in', alt: 'The insights view asks how the morning went and shows a planned adjustment.' },
    he: { label: 'משוב בוקר', alt: 'מסך התובנות מבקש משוב על הבוקר ומציג התאמה מתוכננת.' } },
  { src: '/images/cv/portfolio/wake-onboarding-first-run.webp',
    en: { label: 'First launch', alt: 'The first-run introduction explains the alarm’s wake routine.' },
    he: { label: 'הפעלה ראשונה', alt: 'מסך ההיכרות מסביר את שגרת ההשכמה.' } },
];

function wakeQaMedia(locale: PortfolioLocale) {
  const [hero, ...gallery] = wakeQaScreens.map(({src, ...translations}): ShowcaseMedia => {
    const { label, alt } = translations[locale];
    const provenance = locale === 'he' ? 'צילום מגרסת בדיקה של האפליקציה.' : 'Captured from an Android QA build.';
    return { src, label, alt, caption: `${alt} ${provenance}`, aspect: 'portrait', contain: true };
  });
  return { hero, gallery };
}

const projects: LocalizedProject[] = [
  {
    base: {
      slug: 'pileheads',
      number: '02',
      title: 'PILEHEADS',
      year: '2026',
      updatedAt: '2026-12-11',
      technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'WebSockets', 'Neon PostgreSQL', 'Vercel'],
      accent: '#a43b29',
      accentSoft: '#f0d7b4',
      liveUrl: 'https://pileheads.com/play',
      repositoryUrl: 'https://github.com/CartShift/pileheads',
      media: {
        en: {
          hero: {
            src: '/images/work/pileheads-table.webp',
            alt: 'PILEHEADS match in the browser with the shared pile on a green felt table',
            label: 'Browser tabletop',
            caption: 'The live browser game in the middle of a match against a bot.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/cv/portfolio/pileheads-back.webp',
            alt: 'PILEHEADS card back artwork from the game repository',
            label: 'Card back',
            caption: 'A card-back design from the physical and digital deck assets.',
            aspect: 'portrait',
            contain: true,
          }, {
            "src": "/images/cv/portfolio/pileheads-round-result.webp",
            "label": "Round result",
            "alt": "PILEHEADS exported results card after a two-player round",
            "caption": "The game’s share card records a first-out finish after 65 moves.",
            "aspect": "portrait",
            "contain": true
          }, {
            src: '/images/cv/portfolio/pileheads-opening.webp',
            alt: 'PILEHEADS opening turns with three cards in hand',
            label: 'Opening turns',
            caption: 'Early in the round, the player has three cards in hand and the shared pile is in play.',
            aspect: 'wide',
            contain: true,
          }, {
            src: '/images/cv/portfolio/pileheads-deck.webp',
            alt: 'Original PILEHEADS illustrated card faces arranged in a deck sprite sheet',
            label: 'Original card artwork',
            caption: 'Actual illustrated deck assets from the game, not a screenshot of the browser tabletop.',
            aspect: 'wide',
            contain: true,
          }],
        },
        he: {
          hero: {
            src: '/images/work/pileheads-table.webp',
            alt: 'משחק PILEHEADS בדפדפן עם הערימה המשותפת על שולחן לבד ירוק',
            label: 'שולחן המשחק בדפדפן',
            caption: 'המשחק החי בדפדפן, באמצע משחק מול בוט.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/cv/portfolio/pileheads-back.webp',
            alt: 'עיצוב גב קלף מתוך נכסי המשחק של PILEHEADS',
            label: 'גב הקלף',
            caption: 'עיצוב גב קלף מתוך נכסי החפיסה הפיזית והדיגיטלית.',
            aspect: 'portrait',
            contain: true,
          }, {
            "src": "/images/cv/portfolio/pileheads-round-result.webp",
            "label": "תוצאת הסיבוב",
            "alt": "כרטיס תוצאה מיוצא של PILEHEADS אחרי סיבוב לשני שחקנים",
            "caption": "כרטיס השיתוף של המשחק מתעד ניצחון אחרי 65 מהלכים.",
            "aspect": "portrait",
            "contain": true
          }, {
            src: '/images/cv/portfolio/pileheads-opening.webp',
            alt: 'תחילת סיבוב ב-PILEHEADS עם שלושה קלפים ביד',
            label: 'תחילת הסיבוב',
            caption: 'בתחילת הסיבוב לשחקן יש שלושה קלפים ביד והערימה המשותפת כבר במשחק.',
            aspect: 'wide',
            contain: true,
          }, {
            src: '/images/cv/portfolio/pileheads-deck.webp',
            alt: 'איורי הקלפים המקוריים של PILEHEADS מסודרים בגיליון אחד',
            label: 'איורי קלפים מקוריים',
            caption: 'גרפיקות אמיתיות של חפיסת המשחק, ולא צילום מסך של ממשק המשחק בדפדפן.',
            aspect: 'wide',
            contain: true,
          }],
        },
      },
    },
    en: {
      descriptor: 'Physical-first game · Real-time multiplayer',
      status: 'Active playtest product',
      summary: 'A 58-card game I invented, playable in the browser with two to five people or bots. Every move is checked by one rules engine on the server.',
      audience: 'Friends and card-game players who want to share a fast, tactical tabletop experience in person or online.',
      role: 'Founder · Game design · Product & UX · Full-stack engineering',
      highlights: ['The server decides every move and hides every rival’s hand', '80,000 simulated matches behind one rule change', 'One rules engine for players, bots and tests'],
    },
    he: {
      descriptor: 'משחק קלפים פיזי ודיגיטלי · מולטיפלייר בזמן אמת',
      status: 'מוצר פעיל בשלב Playtest',
      summary: 'משחק של 58 קלפים שהמצאתי, ואפשר לשחק בו בדפדפן, שניים עד חמישה שחקנים או מול בוטים. כל מהלך נבדק בשרת על ידי מנוע חוקים אחד.',
      audience: 'לחברים ולחובבי משחקי קלפים שרוצים חוויית משחק מהירה וטקטית, פנים אל פנים או אונליין.',
      role: 'Founder · עיצוב משחק · מוצר ו-UX · פיתוח Full-stack',
      highlights: ['השרת מאשר כל מהלך ומסתיר את היד של כל יריב', '80,000 משחקים בסימולציה מאחורי שינוי חוק אחד', 'מנוע חוקים אחד לשחקנים, לבוטים ולבדיקות'],
    },
  },
  {
    base: {
      slug: 'starlinker',
      number: '01',
      title: 'StarLinker',
      year: '2026',
      updatedAt: '2026-09-20',
      technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Replicache', 'Supabase', 'AI SDK'],
      accent: '#7367f0',
      accentSoft: '#d8d3ff',
      liveUrl: 'https://starlinker.io',
      media: {
        en: {
          hero: {
            src: '/images/work/starlinker-map.webp',
            alt: 'StarLinker map joining notes, tasks, files and a Friday meeting, with a suggestion from Cosmo waiting for approval',
            label: 'Live map demo',
            caption: 'The public demo follows a fictional blocker to the meeting it puts at risk. Cosmo suggests a fix that a person has to approve.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/work/starlinker-home.webp',
            alt: 'StarLinker website home page with its map preview',
            label: 'Public site',
            caption: 'The public site introduces the map, the typed links and Cosmo.',
            aspect: 'wide',
            contain: true,
          }],
        },
        he: {
          hero: {
            src: '/images/work/starlinker-map.webp',
            alt: 'מפה של StarLinker שמחברת הערות, משימות, קבצים ופגישת יום שישי, עם הצעה של Cosmo שמחכה לאישור',
            label: 'הדגמת מפה חיה',
            caption: 'ההדגמה הציבורית עוקבת אחרי חסם בתרחיש בדוי עד לפגישה שהוא מסכן. Cosmo מציע תיקון שאדם צריך לאשר.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/work/starlinker-home.webp',
            alt: 'דף הבית של אתר StarLinker עם תצוגה של המפה',
            label: 'האתר הציבורי',
            caption: 'האתר הציבורי מציג את המפה, את הקשרים ואת Cosmo.',
            aspect: 'wide',
            contain: true,
          }],
        },
      },
    },
    en: {
      descriptor: 'AI-native productivity',
      status: 'Founder product',
      summary: 'A visual workspace where notes, tasks, people and files live on one map, joined by the reason they belong together. An AI agent can suggest changes, and only you can approve them.',
      audience: 'People who think spatially and want one place to plan work, life and long-term goals without reducing everything to disconnected lists.',
      role: 'Founder · Product concept · UX · Architecture · Full-stack · AI',
      highlights: ['Keeps working offline and syncs when you’re back', 'AI suggestions you approve, and can undo', 'One set of permissions for people, AI and outside tools'],
    },
    he: {
      descriptor: 'פרודוקטיביות AI-native',
      status: 'מוצר founder-led',
      summary: 'סביבת עבודה ויזואלית שבה הערות, משימות, אנשים וקבצים חיים על מפה אחת, והסיבה היא שמחברת ביניהם. סוכן AI יכול להציע שינויים, ורק אתם יכולים לאשר.',
      audience: 'לאנשים שחושבים בצורה ויזואלית ורוצים מקום אחד לתכנן עבודה, חיים ומטרות ארוכות טווח בלי להפוך הכל לרשימות מנותקות.',
      role: 'Founder · קונספט מוצר · UX · ארכיטקטורה · Full-stack · AI',
      highlights: ['ממשיך לעבוד בלי חיבור ומסתנכרן כשחוזרים', 'הצעות AI שמאשרים, ואפשר לבטל', 'אותן הרשאות לאנשים, ל-AI ולכלים חיצוניים'],
    },
  },
  {
    base: {
      slug: 'rightflow',
      number: '03',
      title: 'RightFlow',
      year: '2025-26',
      updatedAt: '2026-09-20',
      technologies: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'Firebase'],
      accent: '#2563eb',
      accentSoft: '#cbdcfb',
      liveUrl: 'https://right-flow.com',
      media: {
        en: {
          hero: {
            src: '/images/work/rightflow-en.webp',
            alt: 'RightFlow home page asking whether your employer is paying you correctly',
            label: 'Public site',
            caption: 'RightFlow opens with the employee’s own question and promises an answer with its sources.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/work/rightflow-report-en.webp',
            alt: 'RightFlow sample report with findings linked to their source documents',
            label: 'Sample report',
            caption: 'Each finding in the sample report shows the documents and lines it came from.',
            aspect: 'wide',
            contain: true,
          }],
        },
        he: {
          hero: {
            src: '/images/work/rightflow-he.webp',
            alt: 'דף הבית של RightFlow ששואל אם המעסיק משלם לך נכון',
            label: 'האתר הציבורי',
            caption: 'RightFlow נפתח בשאלה של העובד ומבטיח תשובה עם מקורות.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/work/rightflow-report-he.webp',
            alt: 'דוח לדוגמה של RightFlow עם ממצאים שמקושרים למסמכי המקור',
            label: 'דוח לדוגמה',
            caption: 'כל ממצא בדוח לדוגמה מציג את המסמכים והשורות שמהם הגיע.',
            aspect: 'wide',
            contain: true,
          }],
        },
      },
    },
    en: {
      descriptor: 'Payroll and pension checks',
      status: 'Founder product',
      summary: 'Checks whether an employer pays what it promised. RightFlow compares the contract, the payslips and the pension fund’s own records, and shows the exact lines that disagree.',
      audience: 'Employees in Israel who want to check their pay and pension, and the HR teams and advisers who help them.',
      role: 'Founder · Product · Workflow design · Automation · Full-stack',
      highlights: ['Three documents compared line by line', 'Every finding linked to its source', '“Not enough evidence” as a real answer'],
    },
    he: {
      descriptor: 'בדיקות שכר ופנסיה',
      status: 'מוצר founder-led',
      summary: 'בודק אם המעסיק משלם את מה שהבטיח. RightFlow משווה בין החוזה, התלושים והרישומים של קרן הפנסיה, ומראה בדיוק אילו שורות לא מסכימות.',
      audience: 'לעובדים בישראל שרוצים לבדוק את השכר והפנסיה שלהם, ולצוותי משאבי אנוש ויועצים שעוזרים להם.',
      role: 'Founder · מוצר · תכנון workflow · אוטומציה · Full-stack',
      highlights: ['השוואה של שלושה מסמכים, שורה מול שורה', 'כל ממצא מקושר למקור שלו', '״אין מספיק ראיות״ היא תשובה אמיתית'],
    },
  },
  {
    base: {
      slug: 'ensemblis',
      number: '06',
      title: 'Ensemblis',
      year: '2026',
      updatedAt: '2027-01-01',
      technologies: ['Next.js', 'React', 'TypeScript', 'AI workflows', 'Media APIs', 'Automation'],
      accent: '#9b72f2',
      accentSoft: '#ddd0ff',
      liveUrl: `${siteUrl}/ensemblis`,
      media: {
        en: {
          hero: {
            src: '/images/cv/portfolio/ensemblis-editorial.svg',
            alt: 'Ensemblis editorial concept artwork with a vinyl record and music-release graphics, not a product screenshot',
            label: 'Editorial concept',
            caption: 'A visual direction for an artist operating system. Concept artwork, not an application screenshot.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [],
        },
        he: {
          hero: {
            src: '/images/cv/portfolio/ensemblis-editorial.svg',
            alt: 'איור קונספט של Ensemblis עם תקליט ואלמנטים מעולם המוזיקה',
            label: 'איור קונספט',
            caption: 'כיוון חזותי למערכת. איור קונספט, לא צילום מסך.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [],
        },
      },
    },
    en: {
      descriptor: 'Artist operating system',
      status: 'Private beta',
      summary: 'One place for an independent artist to run everything after the last mix: the release, the content, the press and the distribution. In private beta.',
      audience: 'Independent artists and small teams who currently run releases, content, media and distribution across too many disconnected tools.',
      role: 'Founder · Product concept · Product design · AI systems · Full-stack',
      highlights: ['Every task hangs from the release date', 'AI prepares drafts, the artist decides', 'What worked last time feeds the next plan'],
    },
    he: {
      descriptor: 'מערכת הפעלה לאמנים',
      status: 'בטא סגורה',
      summary: 'מקום אחד שבו אמן עצמאי מנהל את כל מה שקורה אחרי המיקס האחרון: הריליס, התוכן, התקשורת וההפצה. בבטא סגורה.',
      audience: 'לאמנים עצמאיים וצוותים קטנים שמנהלים כיום ריליסים, תוכן, מדיה והפצה בין יותר מדי כלים מנותקים.',
      role: 'Founder · קונספט מוצר · Product design · מערכות AI · Full-stack',
      highlights: ['כל משימה תלויה בתאריך הריליס', 'ה-AI מכין טיוטות, האמן מחליט', 'מה שעבד בפעם הקודמת נכנס לתוכנית הבאה'],
    },
  },
  {
    base: {
      slug: 'wakemyway',
      number: '04',
      title: 'WakeMyWay',
      year: '2026',
      updatedAt: '2026-09-20',
      technologies: ['Kotlin', 'Jetpack Compose', 'AlarmManager', 'Direct Boot', 'On-device Speech', 'Roborazzi', 'GitHub Actions'],
      accent: '#ff8b5f',
      accentSoft: '#ffd7c6',
      repositoryUrl: 'https://github.com/yotamon/WakeMyWay',
      media: {
        en: wakeQaMedia('en'),
        he: wakeQaMedia('he'),
      },
    },
    en: {
      descriptor: 'Adaptive Android alarm',
      status: 'Active personal product',
      summary: 'An Android alarm that stays with you for the first minutes after it rings, and talks you from awake to up. If everything clever fails, it still rings.',
      audience: 'People who genuinely want to get up at a chosen time but need something smarter than a louder sound or another generic alarm challenge.',
      role: 'Founder · Product · Android architecture · UX · Kotlin',
      highlights: ['Rings without internet, AI or the app screen', 'Survives a restart before the first unlock', 'Learns on the phone, and asks before it changes'],
    },
    he: {
      descriptor: 'שעון מעורר אדפטיבי ל-Android',
      status: 'מוצר אישי פעיל',
      summary: 'שעון מעורר לאנדרואיד שנשאר איתכם בדקות הראשונות אחרי הצלצול, ועוזר לעבור מערים לעומד. גם אם כל החלקים החכמים נכשלים, הוא מצלצל.',
      audience: 'לאנשים שבאמת רוצים לקום בשעה שבחרו, אבל צריכים משהו חכם יותר מצליל חזק יותר או עוד משימת השכמה גנרית.',
      role: 'Founder · מוצר · ארכיטקטורת Android · UX · Kotlin',
      highlights: ['מצלצל בלי אינטרנט, בלי AI ובלי מסך האפליקציה', 'שורד הפעלה מחדש עוד לפני פתיחת הנעילה', 'לומד בטלפון עצמו, ושואל לפני שהוא משנה'],
    },
  },
  {
    base: {
      slug: 'cartshift-studio',
      number: '05',
      title: 'CartShift Studio',
      year: '2025-26',
      updatedAt: '2026-09-20',
      technologies: ['Next.js', 'React', 'TypeScript', 'Firebase', 'PayPal', 'Puppeteer'],
      accent: '#6157d8',
      accentSoft: '#d7d2ff',
      liveUrl: 'https://cart-shift.com/en',
      media: {
        en: {
          hero: {
            src: '/images/work/cartshift-en.webp',
            alt: 'CartShift Studio home page with a field for a store address and a free review button',
            label: 'Public site',
            caption: 'The studio’s site starts with something useful: a free look at the visitor’s store.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/work/cartshift-review-en.webp',
            alt: 'CartShift Studio form for requesting a free store review',
            label: 'Free store review',
            caption: 'The review form opens the client record that later holds the proposal, the payment and the portal.',
            aspect: 'wide',
            contain: true,
          }],
        },
        he: {
          hero: {
            src: '/images/work/cartshift-he.webp',
            alt: 'דף הבית של CartShift Studio עם שדה לכתובת חנות וכפתור לסקירה חינמית',
            label: 'האתר הציבורי',
            caption: 'האתר של הסטודיו מתחיל במשהו שימושי: מבט חינמי על החנות של המבקר.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [{
            src: '/images/work/cartshift-review-he.webp',
            alt: 'הטופס של CartShift Studio לבקשת סקירת חנות חינמית',
            label: 'סקירת חנות חינמית',
            caption: 'טופס הסקירה פותח את רשומת הלקוח, שבהמשך מחזיקה גם את ההצעה, התשלום והפורטל.',
            aspect: 'wide',
            contain: true,
          }],
        },
      },
    },
    en: {
      descriptor: 'Commerce + product engineering',
      status: 'Active product',
      summary: 'The software that runs the Shopify studio I co-founded: the website, a free store review, proposals, payments and the client portal, all built around one client record.',
      audience: 'Clients buying digital product work and the studio team managing acquisition, proposals, delivery and ongoing relationships.',
      role: 'Co-founder · Lead engineer · Product architecture · Full-stack',
      highlights: ['One client record from first form to daily work', 'Payments and roles decided only on the server', 'Hebrew and English, each written for its readers'],
    },
    he: {
      descriptor: 'מסחר + הנדסת מוצר',
      status: 'מוצר פעיל',
      summary: 'התוכנה שמפעילה את סטודיו ה-Shopify שאני שותף מייסד בו: האתר, סקירת חנות חינמית, הצעות מחיר, תשלומים ופורטל לקוחות, סביב רשומת לקוח אחת.',
      audience: 'לבעלי חנויות שקונים עבודת מוצר דיגיטלית, ולצוות הסטודיו שמנהל פניות, הצעות, פרויקטים וקשר עם לקוחות.',
      role: 'Co-founder · Lead engineer · ארכיטקטורת מוצר · Full-stack',
      highlights: ['רשומת לקוח אחת, מהטופס הראשון ועד העבודה השוטפת', 'תשלומים ותפקידים נקבעים רק בשרת', 'עברית ואנגלית, וכל אחת נכתבה לקוראים שלה'],
    },
  },
  {
    base: {
      slug: 'faraggi-family',
      number: '07',
      title: 'The Faraggi Family',
      year: '2026',
      updatedAt: '2026-12-28',
      technologies: ['JavaScript', 'Canvas 2D', 'Bilingual RTL', 'Archival research', 'Claude'],
      accent: '#d9693c',
      accentSoft: '#f7d9c8',
      liveUrl: `${siteUrl}/faraggi-family`,
      media: {
        en: {
          hero: {
            src: '/images/cv/portfolio/faraggi-tree-en.webp',
            alt: 'Fan-shaped family tree of the Faraggi family with seven coloured branches and portraits on its rim',
            label: 'Family tree',
            caption: '179 people in one zoomable fan. The direct line runs through it in orange.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [
            {
              src: '/images/cv/portfolio/faraggi-person-en.webp',
              alt: 'Card of Vitali Faraggi beside the zoomed-in tree, with his portrait from 1900',
              label: 'Person',
              caption: 'Every person opens a card with sources and a note on how certain the link is.',
              aspect: 'wide',
              contain: true,
            },
            {
              src: '/images/cv/portfolio/faraggi-album-en.webp',
              alt: 'Album of studio portraits from Istanbul and Salonica',
              label: 'Album',
              caption: 'Seventeen photographs, 1880 to 1918. Bibliothèque de l’Alliance Israélite Universelle, CC BY-NC-SA 4.0.',
              aspect: 'wide',
              contain: true,
            },
            {
              src: '/images/cv/portfolio/faraggi-map-en.webp',
              alt: 'Map of the places where the family lived, from Salonica to Haifa',
              label: 'Places',
              caption: 'The family’s moves, with the direct line from Salonica to Haifa.',
              aspect: 'wide',
              contain: true,
            },
          ],
        },
        he: {
          hero: {
            src: '/images/cv/portfolio/faraggi-tree-he.webp',
            alt: 'עץ משפחה בצורת מניפה של משפחת פרג׳י, עם שבעה ענפים צבעוניים ודיוקנאות בשוליים',
            label: 'עץ המשפחה',
            caption: '179 אנשים במניפה אחת שאפשר להתקרב אליה. הקו הישיר עובר בה בכתום.',
            aspect: 'wide',
            contain: true,
          },
          gallery: [
            {
              src: '/images/cv/portfolio/faraggi-person-he.webp',
              alt: 'הכרטיס של ויטלי פרג׳י ליד העץ המוגדל, עם דיוקן שלו מ־1900',
              label: 'אדם',
              caption: 'לכל אדם יש כרטיס עם מקורות והסבר עד כמה הקשר ודאי.',
              aspect: 'wide',
              contain: true,
            },
            {
              src: '/images/cv/portfolio/faraggi-album-he.webp',
              alt: 'אלבום של דיוקנאות סטודיו מאיסטנבול ומסלוניקי',
              label: 'אלבום',
              caption: '17 תצלומים, 1880 עד 1918. Bibliothèque de l’Alliance Israélite Universelle, CC BY-NC-SA 4.0.',
              aspect: 'wide',
              contain: true,
            },
            {
              src: '/images/cv/portfolio/faraggi-map-he.webp',
              alt: 'מפת המקומות שבהם חיה המשפחה, מסלוניקי ועד חיפה',
              label: 'מקומות',
              caption: 'הנדודים של המשפחה, והקו הישיר מסלוניקי לחיפה.',
              aspect: 'wide',
              contain: true,
            },
          ],
        },
      },
    },
    en: {
      descriptor: 'Interactive family history',
      status: 'Live personal project',
      summary: 'Eight generations of my family, from an interpreter at the French consulate in Salonica in 1778 to today, in one tree you can fly through.',
      audience: 'My family, and anyone curious how a scattered archive can become something you want to explore.',
      role: 'Concept and product direction · Built with Claude',
      highlights: ['179 people and 38 cited sources', 'Every inferred family link is marked', 'Portraits, timeline, map and story in two languages'],
    },
    he: {
      descriptor: 'היסטוריה משפחתית אינטראקטיבית',
      status: 'פרויקט אישי באוויר',
      summary: 'שמונה דורות של המשפחה שלי, ממתורגמן בקונסוליה הצרפתית בסלוניקי ב־1778 ועד היום, בעץ אחד שאפשר לטוס בו.',
      audience: 'למשפחה שלי, ולמי שסקרן לראות איך ארכיון מפוזר הופך למשהו שרוצים לחקור.',
      role: 'קונספט והובלת מוצר · נבנה עם Claude',
      highlights: ['179 אנשים ו־38 מקורות', 'כל קשר משפחתי משוער מסומן', 'דיוקנאות, ציר זמן, מפה וסיפור בשתי שפות'],
    },
  },
];

export const portfolioShowcaseSlugs = [...portfolioShowcaseOrder];

export function getPortfolioShowcases(locale: string): PortfolioShowcaseProject[] {
  const resolvedLocale: PortfolioLocale = locale === 'he' ? 'he' : 'en';

  return [...projects]
    .sort(
      (a, b) =>
        (portfolioShowcaseRank.get(a.base.slug) ?? Number.MAX_SAFE_INTEGER) -
        (portfolioShowcaseRank.get(b.base.slug) ?? Number.MAX_SAFE_INTEGER)
    )
    .map(project => {
      const copy = project[resolvedLocale];
      const media = project.base.media[resolvedLocale] ?? project.base.media.en;

      return {
        ...project.base,
        ...copy,
        hero: media.hero,
        gallery: media.gallery,
      };
    });
}

export function getPortfolioShowcase(slug: string, locale: string): PortfolioShowcaseProject | null {
  return getPortfolioShowcases(locale).find(project => project.slug === slug) ?? null;
}

export function getNextPortfolioShowcase(slug: string, locale: string): PortfolioShowcaseProject | null {
  const localized = getPortfolioShowcases(locale);
  const index = localized.findIndex(project => project.slug === slug);
  if (index < 0) return null;
  return localized[(index + 1) % localized.length] ?? null;
}
