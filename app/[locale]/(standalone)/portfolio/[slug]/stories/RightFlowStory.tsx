import EvidenceDesk, { type Finding, type Paper } from './EvidenceDesk';
import { Decisions, Facts, pick, type StoryProps } from './parts';
import Shot from './Shot';
import './rightflow.css';

/** RightFlow: a desk with the evidence on it. The demo is the hero. */
export default function RightFlowStory({ project, he }: StoryProps) {
  const l = pick(he);
  const close = l('Close', 'סגירה');
  const lang = he ? 'he' : 'en';
  const papers: Paper[] = [
    { id: 'contract', title: l('Employment contract', 'חוזה עבודה'), from: l('What was promised', 'מה שהובטח'), rows: [
      { label: l('Pensionable salary', 'שכר לפנסיה'), value: '₪14,000', finding: ['mismatch'] },
      { label: l('Employer pension', 'הפרשת מעסיק לפנסיה'), value: '6.5%', finding: ['mismatch'] },
      { label: l('Study fund', 'קרן השתלמות'), value: l('From day one', 'מהיום הראשון'), finding: ['unknown'] },
    ] },
    { id: 'payslip', title: l('Payslip, January', 'תלוש שכר, ינואר'), from: l('What was reported', 'מה שדווח'), rows: [
      { label: l('Employer pension', 'הפרשת מעסיק לפנסיה'), value: '₪910', finding: ['mismatch'] },
      { label: l('Month', 'חודש'), value: l('January', 'ינואר'), finding: ['timing'] },
      { label: l('Study fund', 'קרן השתלמות'), value: '₪350', finding: ['unknown'] },
    ] },
    { id: 'fund', title: l('Pension fund statement', 'דוח קרן הפנסיה'), from: l('What arrived', 'מה שהגיע'), missing: l('Study fund statement: not uploaded', 'דוח קרן השתלמות: לא הועלה'), rows: [
      { label: l('Salary on file', 'שכר מדווח'), value: '₪12,000', finding: ['mismatch'] },
      { label: l('Employer deposit', 'הפקדת מעסיק'), value: '₪780', finding: ['mismatch'] },
      { label: l('Received', 'התקבל'), value: l('4 March', '4 במרץ'), finding: ['timing'] },
    ] },
  ];
  const findings: Finding[] = [
    { id: 'mismatch', question: l('Did the right amount arrive?', 'הגיע הסכום הנכון?'), verdict: l('₪130 a month is missing', 'חסרים ₪130 בחודש'), text: l(
      'The contract and the payslip agree on ₪910. The fund received ₪780, because it was told the salary is ₪12,000. Over a year that is ₪1,560.',
      'החוזה והתלוש מסכימים על ₪910. הקרן קיבלה ₪780, כי דווח לה שכר של ₪12,000. לאורך שנה מדובר ב-₪1,560.',
    ) },
    { id: 'timing', question: l('Did it arrive in its month?', 'הגיע בזמן?'), verdict: l('It arrived, but late', 'הגיע, אבל באיחור'), text: l(
      'January’s deposit reached the fund on 4 March. The money isn’t missing. It’s a date to raise with payroll, so it doesn’t get counted as a shortfall.',
      'ההפקדה של ינואר הגיעה לקרן ב-4 במרץ. הכסף לא חסר. זה תאריך שצריך לברר מול השכר, ולכן הוא לא נספר כחוסר.',
    ) },
    { id: 'unknown', question: l('What about the study fund?', 'ומה עם קרן ההשתלמות?'), verdict: l('Can’t tell yet', 'עוד אי אפשר לדעת'), text: l(
      'The payslip shows ₪350, but nobody uploaded the study fund’s own statement. RightFlow asks for it and leaves the question open. It doesn’t guess.',
      'בתלוש מופיעים ₪350, אבל אף אחד לא העלה את הדוח של קרן ההשתלמות. RightFlow מבקש אותו ומשאיר את השאלה פתוחה. הוא לא מנחש.',
    ) },
  ];

  return (
    <>
      <section className="rf-hero">
        <div className="st-wrap">
          <h1>{l('Is your employer paying you correctly?', 'המעסיק שלך משלם לך נכון?')}</h1>
          <p className="st-lead">{l(
            'The answer is spread over three documents that were never meant to be read together. RightFlow puts them side by side and shows where they disagree.',
            'התשובה מפוזרת בין שלושה מסמכים שאף אחד לא התכוון שיקראו יחד. RightFlow מניח אותם זה ליד זה ומראה איפה הם לא מסכימים.',
          )}</p>
          <EvidenceDesk papers={papers} findings={findings} copy={{
            group: l('Findings', 'ממצאים'), accept: l('Mark as reviewed', 'לסמן שנבדק'), accepted: l('You reviewed this finding.', 'בדקתם את הממצא הזה.'),
            reopen: l('Reopen', 'לפתוח מחדש'), note: l('A finding stays open until a person looks at it.', 'ממצא נשאר פתוח עד שאדם בודק אותו.'),
          }} />
          <p className="st-note">{l('The documents and amounts are made up for this page.', 'המסמכים והסכומים הומצאו עבור העמוד הזה.')}</p>
        </div>
      </section>

      <Facts project={project} he={he}
        role={l('Founder. Product, workflow design, the web app and the document processing behind it.', 'מייסד. מוצר, תכנון התהליך, האפליקציה ועיבוד המסמכים שמאחוריה.')}
        status={l('Live at right-flow.com, in Hebrew and English, for employees and for the HR teams and advisers who help them.', 'באוויר ב-right-flow.com, בעברית ובאנגלית, לעובדים ולצוותי משאבי אנוש ויועצים שעוזרים להם.')} />

      <section className="rf-why">
        <div className="st-wrap">
          <h2>{l('People don’t need more numbers. They need to know which line to ask about.', 'אנשים לא צריכים עוד מספרים. הם צריכים לדעת על איזו שורה לשאול.')}</h2>
          <div>
            <p>{l(
              'Someone who suspects a mistake in their pension usually has the proof already, in a PDF they can’t read and a fund portal they never open. They don’t ask, because they can’t say exactly what looks wrong.',
              'מי שחושד בטעות בפנסיה שלו בדרך כלל כבר מחזיק בהוכחה, בתוך PDF שקשה לקרוא ובאתר של קרן שאף פעם לא נכנסים אליו. הוא לא שואל, כי הוא לא יודע להגיד בדיוק מה לא בסדר.',
            )}</p>
            <p>{l(
              'So the output isn’t a score. It’s a sentence they can send to payroll, with the documents and lines that back it up.',
              'לכן התוצר הוא לא ציון. הוא משפט שאפשר לשלוח למחלקת השכר, עם המסמכים והשורות שתומכים בו.',
            )}</p>
          </div>
        </div>
      </section>

      <section className="rf-shots">
        <div className="st-wrap">
          <figure>
            <Shot src={`/images/work/rightflow-${lang}.webp`} width={2000} height={1180} sizes="(max-width: 860px) 94vw, 62vw" closeLabel={close}
              alt={l('RightFlow’s public site, which opens with the question of whether your employer is paying you correctly', 'האתר הציבורי של RightFlow, שנפתח בשאלה אם המעסיק משלם נכון')} />
            <figcaption>{l('The first screen asks the employee’s question in the employee’s words. Pension terms come later, when there is a document to attach them to.', 'המסך הראשון שואל את השאלה של העובד במילים של העובד. מונחי פנסיה מגיעים אחר כך, כשיש מסמך שאפשר לחבר אותם אליו.')}</figcaption>
          </figure>
          <figure>
            <Shot src={`/images/work/rightflow-report-${lang}.webp`} width={2000} height={1072} sizes="(max-width: 860px) 94vw, 62vw" closeLabel={close}
              alt={l('RightFlow sample report with each finding linked to the documents it came from', 'דוח לדוגמה של RightFlow, שבו כל ממצא מקושר למסמכים שמהם הגיע')} />
            <figcaption>{l('The sample report. Every finding carries its source, so a payroll manager can check it without taking our word for it.', 'הדוח לדוגמה. לכל ממצא יש מקור, כך שמנהלת שכר יכולה לבדוק אותו בלי לסמוך עלינו.')}</figcaption>
          </figure>
        </div>
      </section>

      <section className="rf-three">
        <div className="st-wrap">
          <h2>{l('Three answers, never two', 'שלוש תשובות, אף פעם לא שתיים')}</h2>
          <dl>
            <div data-verdict="match"><dt>{l('It matches', 'תואם')}</dt><dd>{l('The documents agree, and here are the lines that show it.', 'המסמכים מסכימים, ואלה השורות שמראות את זה.')}</dd></div>
            <div data-verdict="mismatch"><dt>{l('It doesn’t match', 'לא תואם')}</dt><dd>{l('Two documents disagree. This is the gap, and this is where it starts.', 'שני מסמכים לא מסכימים. זה הפער, וכאן הוא מתחיל.')}</dd></div>
            <div data-verdict="unknown"><dt>{l('Not enough evidence', 'אין מספיק ראיות')}</dt><dd>{l('Something is missing, so the question stays open. It’s the least satisfying answer, and the one that earns trust.', 'משהו חסר, ולכן השאלה נשארת פתוחה. זו התשובה הכי פחות מספקת, והיא זו שבונה אמון.')}</dd></div>
          </dl>
        </div>
      </section>

      <Decisions he={he} title={l('Designed for documents you’d rather not share', 'בנוי למסמכים שלא נעים לשתף')} items={[
        {
          title: l('The reading and the judging are separate', 'הקריאה והשיפוט מופרדים'),
          body: l('Extraction turns a messy PDF into fields. Comparison works only on those fields, with plain rules anyone can follow back.', 'שלב החילוץ הופך PDF מבולגן לשדות. ההשוואה עובדת רק על השדות האלה, עם כללים פשוטים שכל אחד יכול לעקוב אחריהם.'),
          price: l('a field that was read badly has to be caught and corrected before the comparison runs.', 'שדה שנקרא לא נכון חייב להיתפס ולהיות מתוקן לפני ההשוואה.'),
        },
        {
          title: l('The back end checks who owns every document', 'השרת בודק למי שייך כל מסמך'),
          body: l('A payslip is as private as it gets. Ownership is verified on the server for each request, and files are encrypted on the way and in storage.', 'תלוש שכר הוא מסמך פרטי מאוד. הבעלות נבדקת בשרת בכל בקשה, והקבצים מוצפנים בדרך ובאחסון.'),
          price: l('every request does a little more work.', 'כל בקשה עושה קצת יותר עבודה.'),
        },
        {
          title: l('One number follows a file through the system', 'מספר אחד מלווה קובץ לאורך כל המערכת'),
          body: l('The browser, the API and the document processor log the same id. When an upload fails, I can see where without opening anyone’s payslip.', 'הדפדפן, ה-API ומעבד המסמכים רושמים את אותו מזהה. כשהעלאה נכשלת, אני רואה איפה בלי לפתוח תלוש של אף אחד.'),
          price: l('every service has to pass it along, including the boring ones.', 'כל שירות צריך להעביר אותו הלאה, גם המשעממים.'),
        },
      ]} />
    </>
  );
}
