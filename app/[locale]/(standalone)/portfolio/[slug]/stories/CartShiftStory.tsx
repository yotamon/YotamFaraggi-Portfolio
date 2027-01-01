import ClientRecord, { type Stage } from './ClientRecord';
import { Decisions, Facts, pick, type StoryProps } from './parts';
import Shot from './Shot';
import './cartshift.css';

/** CartShift Studio: one client record, from a stranger's web form to a working relationship. */
export default function CartShiftStory({ project, he }: StoryProps) {
  const l = pick(he);
  const close = l('Close', 'סגירה');
  const lang = he ? 'he' : 'en';
  const stages: Stage[] = [
    { id: 'request', name: l('Review request', 'בקשה לסקירה'), who: l('The visitor does this', 'המבקר עושה את זה'), added: [
      { label: l('Store', 'חנות'), value: l('lampshop.example', 'lampshop.example') }, { label: l('Frustration', 'מה מציק'), value: l('Plenty of visitors, few orders', 'הרבה מבקרים, מעט הזמנות') },
    ], note: l('No account and no Shopify access needed.', 'בלי חשבון ובלי גישה ל-Shopify.') },
    { id: 'findings', name: l('Findings', 'ממצאים'), who: l('The software, then a person', 'התוכנה, ואז אדם'), added: [
      { label: l('First look', 'מבט ראשון'), value: l('Ready in about a minute', 'מוכן תוך כדקה') }, { label: l('Specialist review', 'סקירת מומחה'), value: l('4 findings, by priority', '4 ממצאים, לפי עדיפות') },
    ], note: l('The quick look is automatic. The findings are written by someone who read the store.', 'המבט המהיר אוטומטי. את הממצאים כותב מי שעבר על החנות.') },
    { id: 'proposal', name: l('Proposal', 'הצעה'), who: l('The studio sends it', 'הסטודיו שולח'), added: [
      { label: l('Scope', 'היקף'), value: l('Product pages and speed', 'עמודי מוצר ומהירות') }, { label: l('Status', 'מצב'), value: l('Accepted by the client', 'אושרה על ידי הלקוח') },
    ], note: l('It starts from the findings, so nobody describes the problem twice.', 'היא מתחילה מהממצאים, כך שאף אחד לא מתאר את הבעיה פעמיים.') },
    { id: 'payment', name: l('Payment', 'תשלום'), who: l('The server confirms it', 'השרת מאשר'), added: [
      { label: l('Invoice', 'חשבונית'), value: l('Paid and recorded once', 'שולמה ונרשמה פעם אחת') },
    ], note: l('The browser can ask to pay. Only the server can say it was paid.', 'הדפדפן יכול לבקש לשלם. רק השרת יכול להגיד ששולם.') },
    { id: 'portal', name: l('Client portal', 'פורטל לקוח'), who: l('Both sides work here', 'שני הצדדים עובדים כאן'), added: [
      { label: l('Workboard', 'לוח עבודה'), value: l('Requests, files and replies', 'בקשות, קבצים ותשובות') },
    ], note: l('The stranger from step one is now a client, and it is still the same record.', 'הזר משלב אחד הוא עכשיו לקוח, ועדיין מדובר באותה רשומה.') },
  ];

  return (
    <>
      <section className="cs-hero">
        <div className="st-wrap">
          <h1>{l('We run the studio on the software I built for it', 'הסטודיו עובד על התוכנה שבניתי לו')}</h1>
          <div className="cs-hero-foot">
            <p className="st-lead">{l(
              'CartShift helps Shopify stores sell better. I co-founded it with Adi Zelter, who leads strategy and clients. I build everything the two of us work on: the website, the free store review, the proposals, the billing and the client portal.',
              'CartShift עוזר לחנויות Shopify למכור טוב יותר. הקמתי אותו עם עדי זלטר, שמובילה אסטרטגיה ולקוחות. אני בונה את כל מה ששנינו עובדים עליו: האתר, סקירת החנות החינמית, ההצעות, החיוב ופורטל הלקוחות.',
            )}</p>
            <a className="cs-button" href={he ? 'https://cart-shift.com/he' : project.liveUrl} target="_blank" rel="noreferrer">{l('Visit CartShift', 'לאתר CartShift')}</a>
          </div>
        </div>
      </section>

      <section className="cs-front">
        <Shot src={`/images/work/cartshift-${lang}.webp`} width={2000} height={1261} sizes="(max-width: 860px) 100vw, 90vw" closeLabel={close} priority
          alt={l('The CartShift Studio home page: “Make your Shopify store work better”, with a field for a store address', 'דף הבית של CartShift Studio, עם שדה להזנת כתובת החנות')} />
      </section>

      <Facts project={project} he={he}
        role={l('Co-founder and lead engineer. Architecture, product, interface, integrations and operations.', 'שותף מייסד ומהנדס ראשי. ארכיטקטורה, מוצר, ממשק, אינטגרציות ותפעול.')}
        status={l('Live in Hebrew and English, and used for real client work. More than 190 test files protect it.', 'באוויר בעברית ובאנגלית, ומשמש לעבודה אמיתית עם לקוחות. יותר מ-190 קובצי בדיקות שומרים עליו.')} />

      <section className="cs-flow">
        <div className="st-wrap">
          <h2>{l('One client, one record, five moments', 'לקוח אחד, רשומה אחת, חמישה רגעים')}</h2>
          <p className="st-lead">{l(
            'Small studios usually stitch together a form, a spreadsheet, a proposal tool, an invoice tool and a chat. Every gap between them is a place to forget someone. Here there are no gaps.',
            'סטודיו קטן בדרך כלל מחבר טופס, גיליון, כלי להצעות מחיר, כלי לחשבוניות וצ׳אט. כל רווח ביניהם הוא מקום לשכוח בו מישהו. כאן אין רווחים.',
          )}</p>
          <ClientRecord stages={stages} copy={{
            client: l('Lamp shop', 'חנות המנורות'), since: l('Fictional client', 'לקוח בדוי'), next: l('Next step', 'לשלב הבא'), again: l('Start over', 'מההתחלה'), stages: l('Stages', 'שלבים'),
          }} />
        </div>
      </section>

      <section className="cs-review">
        <div className="st-wrap">
          <div>
            <h2>{l('The free review is the sales pitch', 'הסקירה החינמית היא המכירה')}</h2>
            <p className="st-lead">{l(
              'A store owner gets something useful before we ask for anything. The first look checks the public pages, usually within a minute. Then a specialist goes through the store and emails three to five findings in order of priority.',
              'בעל החנות מקבל משהו שימושי לפני שביקשנו משהו. המבט הראשון בודק את העמודים הציבוריים, בדרך כלל תוך דקה. אחר כך מומחה עובר על החנות ושולח במייל שלושה עד חמישה ממצאים לפי סדר עדיפות.',
            )}</p>
          </div>
          <Shot src={`/images/work/cartshift-review-${lang}.webp`} width={2000} height={1261} sizes="(max-width: 860px) 94vw, 60vw" closeLabel={close}
            alt={l('The free store review request form', 'טופס הבקשה לסקירת חנות חינמית')} />
        </div>
      </section>

      <section className="cs-money">
        <div className="st-wrap">
          <h2>{l('Reads can be live. Money can’t.', 'קריאה יכולה להיות חיה. כסף לא.')}</h2>
          <div>
            <div><h3>{l('The browser may watch', 'לדפדפן מותר לצפות')}</h3><p>{l(
              'Project status, messages and boards update in front of you, straight from the database, inside strict access rules. It feels instant because nothing stands in between.',
              'מצב הפרויקט, הודעות ולוחות מתעדכנים מולכם ישר ממסד הנתונים, בתוך כללי גישה קשיחים. זה מרגיש מיידי כי שום דבר לא עומד באמצע.',
            )}</p></div>
            <div><h3>{l('Only the server may decide', 'רק לשרת מותר להחליט')}</h3><p>{l(
              'Payments, roles and identity go through an authenticated server call that checks who you are and which client you belong to. It is slower by design.',
              'תשלומים, תפקידים וזהות עוברים דרך קריאה מאומתת לשרת, שבודקת מי אתם ולאיזה לקוח אתם שייכים. זה איטי יותר בכוונה.',
            )}</p></div>
          </div>
        </div>
      </section>

      <Decisions he={he} title={l('Two people can only look after so much', 'שני אנשים יכולים לתחזק רק עד גבול מסוים')} items={[
        {
          title: l('I said no to Kubernetes, a second database and another queue', 'אמרתי לא ל-Kubernetes, למסד נתונים שני ולעוד תור'),
          body: l('Each one solves a problem we could describe but couldn’t measure. One well-organised application is easier to fix at night.', 'כל אחד מהם פותר בעיה שידענו לתאר אבל לא למדוד. יישום אחד מסודר קל יותר לתקן בלילה.'),
          price: l('if the numbers change, I’ll have a migration to do.', 'אם המספרים ישתנו, תחכה לי הגירה.'),
        },
        {
          title: l('An email is claimed before it’s sent', 'מייל נתפס לפני שהוא נשלח'),
          body: l('Each message in the queue can be picked up once, and a retry carries the same key to the mail provider. A crash in the middle doesn’t greet a client twice.', 'כל הודעה בתור נתפסת פעם אחת, וניסיון חוזר נושא את אותו מפתח לספק המייל. קריסה באמצע לא שולחת ללקוח ברכה כפולה.'),
          price: l('a stuck message needs a person to look at it.', 'הודעה שנתקעה צריכה אדם שיבדוק אותה.'),
        },
        {
          title: l('Hebrew isn’t a mirrored English', 'עברית היא לא אנגלית הפוכה'),
          body: l('Both languages have their own copy, type and reading order, from the home page to the client portal.', 'לכל שפה יש טקסטים, גופן וסדר קריאה משלה, מדף הבית ועד פורטל הלקוחות.'),
          price: l('every feature ships twice.', 'כל פיצ׳ר יוצא פעמיים.'),
        },
      ]} />
    </>
  );
}
