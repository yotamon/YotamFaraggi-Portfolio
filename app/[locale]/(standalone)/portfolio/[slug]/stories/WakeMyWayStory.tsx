import Image from 'next/image';
import FailureTest from './FailureTest';
import { Decisions, Facts, pick, type StoryProps } from './parts';
import './wakemyway.css';

const screens = '/images/cv/portfolio/wake-';

/** WakeMyWay: scrolling takes you from the night before to the morning after. */
export default function WakeMyWayStory({ project, he }: StoryProps) {
  const l = pick(he);
  const Phone = ({ name, alt, priority }: { name: string; alt: string; priority?: boolean }) => (
    <span className="wm-phone"><Image src={`${screens}${name}.webp`} alt={alt} width={393} height={852} sizes="(max-width: 860px) 60vw, 320px" priority={priority} /></span>
  );
  return (
    <>
      <section className="wm-night">
        <div className="st-wrap">
          <div>
            <h1>{l('Hearing the alarm is the easy part', 'לשמוע את השעון זה החלק הקל')}</h1>
            <p className="st-lead">{l(
              'Most alarms stop working the second you turn them off. WakeMyWay is an Android alarm that stays with you for the few minutes after it rings, when getting up is actually decided.',
              'רוב השעונים מפסיקים לעבוד ברגע שמכבים אותם. WakeMyWay הוא שעון מעורר לאנדרואיד שנשאר איתכם בדקות שאחרי הצלצול, שבהן באמת מחליטים אם לקום.',
            )}</p>
          </div>
          <Phone name="tonight-with-navigation" priority alt={l('WakeMyWay the night before: the next alarm and the plan for the morning on one screen', 'WakeMyWay בלילה שלפני: השעון הבא ותוכנית הבוקר במסך אחד')} />
        </div>
      </section>

      <Facts project={project} he={he}
        role={l('Founder. Product, interaction design and the whole Android app in Kotlin.', 'מייסד. מוצר, עיצוב אינטראקציה וכל אפליקציית האנדרואיד ב-Kotlin.')}
        status={l('I wake up with it, and signed builds are on GitHub. Overnight reliability on more physical phones is the last gate before a paid launch.', 'אני מתעורר איתו, וגרסאות חתומות זמינות ב-GitHub. אמינות לילית על עוד מכשירים פיזיים היא השער האחרון לפני השקה בתשלום.')} />

      <section className="wm-eve">
        <div className="st-wrap">
          <div className="wm-hour"><strong><bdi>23:10</bdi></strong>
            <h2>{l('You tonight, writing to you tomorrow', 'אתם של הלילה, כותבים לעצמכם של מחר')}</h2>
            <p className="st-lead">{l(
              'At night you know why you want to get up. In the morning you don’t. So the plan is made before bed: the time, the sound, and one small first step that is hard to argue with.',
              'בלילה אתם יודעים למה אתם רוצים לקום. בבוקר כבר לא. לכן התוכנית נקבעת לפני השינה: השעה, הצליל, וצעד ראשון קטן שקשה להתווכח איתו.',
            )}</p>
          </div>
          <div className="wm-pair">
            <Phone name="alarm-editor-configured" alt={l('The alarm editor with a time, repeat days and a wake sound', 'עורך השעון עם שעה, ימי חזרה וצליל השכמה')} />
            <Phone name="alarms-overview" alt={l('The list of alarms with their schedules', 'רשימת השעונים עם לוחות הזמנים שלהם')} />
          </div>
        </div>
      </section>

      <section className="wm-fail">
        <div className="st-wrap">
          <div className="wm-hour"><strong><bdi>06:29</bdi></strong>
            <h2>{l('Switch everything off. It still rings.', 'כבו הכול. הוא עדיין מצלצל.')}</h2>
            <p className="st-lead">{l(
              'An alarm has one unforgivable bug. The voice, the motion and the learning are all extras built around a plain alarm that needs none of them.',
              'לשעון מעורר יש באג אחד שלא סולחים עליו. הקול, התנועה והלמידה הם תוספות סביב שעון פשוט שלא צריך אף אחת מהן.',
            )}</p>
          </div>
          <FailureTest parts={[
            { id: 'net', name: l('Internet', 'אינטרנט'), without: l('No connection. Speech and the session run on the phone.', 'אין חיבור. הדיבור וההשכמה רצים על הטלפון.') },
            { id: 'voice', name: l('AI voice', 'קול AI'), without: l('No AI voice. The phone’s own voice takes over.', 'אין קול AI. הקול של הטלפון מחליף אותו.') },
            { id: 'mic', name: l('Microphone', 'מיקרופון'), without: l('It can’t hear you. You answer with buttons.', 'הוא לא שומע אתכם. עונים בכפתורים.') },
            { id: 'motion', name: l('Motion sensor', 'חיישן תנועה'), without: l('It can’t feel you move. It asks.', 'הוא לא מרגיש אם זזתם. הוא שואל.') },
            { id: 'app', name: l('The full app screen', 'מסך האפליקציה המלא'), without: l('The screen didn’t open. The sound plays anyway.', 'המסך לא נפתח. הצליל מתנגן בכל זאת.') },
            { id: 'boot', name: l('A phone that stayed on', 'טלפון שנשאר דלוק'), without: l('It restarted overnight. The alarm is restored before you unlock.', 'הוא הופעל מחדש בלילה. השעון משוחזר עוד לפני שפותחים נעילה.') },
          ]} copy={{
            all: l('Switch everything off', 'לכבות הכול'), reset: l('Switch it back on', 'להדליק בחזרה'), alarm: l('Ringing', 'מצלצל'),
            full: l('Everything works. Alfred says good morning.', 'הכול עובד. אלפרד אומר בוקר טוב.'), bare: l('What’s left is a plain, local alarm. That’s the point.', 'נשאר שעון פשוט ומקומי. זו כל הנקודה.'),
            stop: l('Stop', 'עצירה'), snooze: l('Snooze', 'נודניק'),
          }} />
        </div>
      </section>

      <section className="wm-dawn">
        <div className="st-wrap">
          <div className="wm-hour"><strong><bdi>06:30</bdi></strong>
            <h2>{l('The next few minutes, one small step at a time', 'הדקות הבאות, צעד קטן בכל פעם')}</h2>
          </div>
          <ol>
            {[
              [l('It rings', 'הוא מצלצל'), l('Sound first. No conversation before you’re there.', 'קודם צליל. אין שיחה לפני שאתם שם.')],
              [l('It checks for you', 'הוא בודק שאתם שם'), l('A word, a tap or a movement. Silence never counts as being awake.', 'מילה, נגיעה או תנועה. שתיקה אף פעם לא נחשבת ערות.')],
              [l('It gets you moving', 'הוא מזיז אתכם'), l('Feet on the floor. Stand up. Turn on a light.', 'רגליים על הרצפה. לעמוד. להדליק אור.')],
              [l('It gives you a direction', 'הוא נותן כיוון'), l('The reason you wrote down last night.', 'הסיבה שכתבתם אתמול בלילה.')],
              [l('It lets go', 'הוא משחרר'), l('And later asks if you stayed up.', 'ואחר כך שואל אם נשארתם ערים.')],
            ].map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          <div className="wm-trio">
            <Phone name="wake-oriented" alt={l('During the wake session: a prompt and the first action of the morning', 'במהלך ההשכמה: תזכורת והפעולה הראשונה של הבוקר')} />
            <Phone name="wake-complete" alt={l('The session is complete and shows when the morning started', 'ההשכמה הסתיימה ומוצגת השעה שבה התחיל הבוקר')} />
            <Phone name="insights-populated" alt={l('The check-in asks how the morning went and proposes one change', 'המשוב שואל איך עבר הבוקר ומציע שינוי אחד')} />
          </div>
        </div>
        <div className="wm-sun" aria-hidden="true"><i /><i /><i /></div>
      </section>

      <section className="wm-honest">
        <div className="st-wrap">
          <h2>{l('I deleted the state called “Verified Awake”', 'מחקתי את המצב שנקרא ״ערות מאומתת״')}</h2>
          <div>
            <p className="st-lead">{l(
              'It sounded great and it was a lie. A phone can tell that it was picked up. It can’t tell that you’re awake. The app now says what it knows, and asks later: “Did this wake actually stick?”',
              'זה נשמע נהדר וזה היה שקר. טלפון יודע שהרימו אותו. הוא לא יודע שאתם ערים. עכשיו האפליקציה אומרת מה היא יודעת, ושואלת אחר כך: ״ההשכמה הזאת באמת החזיקה?״',
            )}</p>
            <p>{l(
              'Your answers stay on the phone. They suggest one change at a time, in words, and you can refuse it.',
              'התשובות נשארות בטלפון. הן מציעות שינוי אחד בכל פעם, במילים, ואפשר לסרב לו.',
            )}</p>
          </div>
        </div>
      </section>

      <Decisions he={he} title={l('What holds it up at 06:30', 'מה מחזיק את זה ב-06:30')} items={[
        {
          title: l('Android’s own alarm clock does the waking', 'השעון של אנדרואיד עצמו הוא שמעיר'),
          body: l('The alarm is registered with the system as a real alarm clock. A small copy of it is stored where Android can read it before the first unlock, so a restart at 3 a.m. doesn’t cancel the morning.', 'השעון נרשם במערכת כשעון מעורר אמיתי. עותק קטן שלו נשמר במקום שאנדרואיד יכול לקרוא עוד לפני פתיחת הנעילה הראשונה, כך שהפעלה מחדש ב-3 בלילה לא מבטלת את הבוקר.'),
          price: l('the critical path can’t use any of the app’s nicer parts.', 'הנתיב הקריטי לא יכול להשתמש באף חלק יפה של האפליקציה.'),
        },
        {
          title: l('The session is plain Kotlin with no Android in it', 'ההשכמה היא Kotlin נקי, בלי אנדרואיד בפנים'),
          body: l('What happens after each word, tap or silence is decided by a small state machine. A whole morning runs in a unit test in milliseconds, including the bad ones.', 'מה קורה אחרי כל מילה, נגיעה או שתיקה מוחלט במכונת מצבים קטנה. בוקר שלם רץ בבדיקה תוך אלפיות שנייה, גם הבקרים הגרועים.'),
          price: l('every sensor and voice needs an adapter around it.', 'כל חיישן וכל קול צריכים מתאם סביבם.'),
        },
        {
          title: l('476 tests, and a phone by the bed', '476 בדיקות, וטלפון ליד המיטה'),
          body: l('The suite covers logic and compares screenshots on every change. It can’t prove that one manufacturer’s battery saver won’t kill the app at 4 a.m. Only real nights can.', 'הבדיקות מכסות את הלוגיקה ומשוות צילומי מסך בכל שינוי. הן לא יכולות להוכיח שחיסכון הסוללה של יצרן מסוים לא יהרוג את האפליקציה ב-4 בבוקר. רק לילות אמיתיים יכולים.'),
          price: l('the launch waits for those nights.', 'ההשקה מחכה ללילות האלה.'),
        },
      ]} />
    </>
  );
}
