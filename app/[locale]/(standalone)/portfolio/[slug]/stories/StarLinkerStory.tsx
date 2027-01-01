import CosmoDemo from './CosmoDemo';
import { Decisions, Facts, pick, type StoryProps } from './parts';
import Shot from './Shot';
import StarMap, { type StarEdge, type StarNode } from './StarMap';
import './starlinker.css';

/** StarLinker: the page is a map, and the map is its table of contents. */
export default function StarLinkerStory({ project, he }: StoryProps) {
  const l = pick(he);
  const nodes: StarNode[] = [
    { id: 'note', kind: 'note', type: l('Note', 'הערה'), title: l('What the lists lost', 'מה שהלך לאיבוד ברשימות'), href: '#problem', x: 24, y: 17 },
    { id: 'star', kind: 'project', type: l('Project', 'פרויקט'), title: 'StarLinker', href: '#product', x: 50, y: 48 },
    { id: 'task', kind: 'task', type: l('Task', 'משימה'), title: l('Try Cosmo', 'לנסות את Cosmo'), href: '#cosmo', x: 77, y: 25 },
    { id: 'file', kind: 'file', type: l('File', 'קובץ'), title: l('How an edit travels', 'המסלול של עריכה'), href: '#sync', x: 78, y: 73 },
    { id: 'choice', kind: 'decision', type: l('Decision', 'החלטה'), title: l('Three choices, three prices', 'שלוש בחירות ומה שילמתי'), href: '#decisions', x: 25, y: 80 },
  ];
  const edges: StarEdge[] = [
    { from: 'note', to: 'star', why: l('started', 'בגללה נולד') },
    { from: 'task', to: 'star', why: l('suggests changes to', 'מציע שינויים ב') },
    { from: 'file', to: 'star', why: l('keeps in step', 'שומר מסונכרן') },
    { from: 'choice', to: 'star', why: l('shaped', 'עיצבה את') },
  ];

  return (
    <>
      <section className="sl-hero">
        <div className="st-wrap">
          <div className="sl-hero-copy">
            <h1>{l('Lists keep the items. StarLinker keeps the reasons.', 'רשימות שומרות את הפריטים. StarLinker שומר את הסיבות.')}</h1>
            <p className="st-lead">{l(
              'A visual workspace where notes, tasks, people, files and meetings live on one map, joined by the reason they belong together. I founded it, designed it and wrote the code.',
              'סביבת עבודה ויזואלית שבה הערות, משימות, אנשים, קבצים ופגישות חיים על מפה אחת, ומה שמחבר ביניהם הוא הסיבה. אני ייסדתי, עיצבתי וכתבתי את הקוד.',
            )}</p>
            <a className="sl-button" href={project.liveUrl} target="_blank" rel="noreferrer">{l('Open starlinker.io', 'לאתר starlinker.io')}</a>
          </div>
          <StarMap nodes={nodes} edges={edges} rtl={he} label={l('Chapters of this case study', 'הפרקים בעמוד')} />
        </div>
      </section>

      <Facts project={project} he={he}
        role={l('Founder. Product, design, architecture, front end, back end and the AI layer.', 'מייסד. מוצר, עיצוב, ארכיטקטורה, צד לקוח, צד שרת ושכבת ה-AI.')}
        status={l('Live, with paid plans. In active development, with 312 test files and 12 written architecture decisions behind it.', 'באוויר, עם מסלולים בתשלום. בפיתוח פעיל, עם 312 קובצי בדיקות ו-12 החלטות ארכיטקטורה כתובות מאחוריו.')} />

      <section className="sl-problem" id="problem">
        <div className="st-wrap">
          <blockquote>
            <p>{l(
              'I could write things down. The hard part was returning later and remembering why they mattered.',
              'לכתוב דברים ידעתי. הקושי היה לחזור אליהם אחר כך ולהיזכר למה הם היו חשובים.',
            )}</p>
            <footer>{l('From my founder’s note on starlinker.io', 'מתוך דבר המייסד באתר StarLinker')}</footer>
          </blockquote>
          <p className="st-lead">{l(
            'A task says “send the logo”. It doesn’t say that the landing page is stuck without it, or that Maya promised it on a call. Most tools drop that part. In StarLinker the link between two things is something you can see, name and search.',
            'במשימה כתוב ״לשלוח לוגו״. לא כתוב שדף הנחיתה תקוע בלעדיו, או שמאיה הבטיחה אותו בשיחה. רוב הכלים מאבדים את החלק הזה. ב-StarLinker הקשר בין שני דברים הוא משהו שרואים, נותנים לו שם ומחפשים לפיו.',
          )}</p>
        </div>
      </section>

      <section className="sl-product" id="product">
        <figure>
          <Shot src="/images/work/starlinker-map.webp" width={2000} height={1574} sizes="(max-width: 860px) 100vw, 88vw" closeLabel={l('Close', 'סגירה')}
            alt={l('StarLinker’s public map: notes, tasks, files and a meeting joined by named links, with a suggestion from Cosmo waiting for approval', 'המפה הציבורית של StarLinker: הערות, משימות, קבצים ופגישה שמחוברים בקשרים עם שמות, והצעה של Cosmo שמחכה לאישור')} />
          <figcaption className="st-wrap">{l(
            'The live demo on starlinker.io. Follow the lines and you can explain why a Friday meeting is at risk without opening a single document. The team in it is fictional.',
            'ההדגמה החיה ב-starlinker.io. מספיק לעקוב אחרי הקווים כדי להבין למה פגישת יום שישי בסיכון, בלי לפתוח אף מסמך. הצוות בהדגמה בדוי.',
          )}</figcaption>
        </figure>
      </section>

      <section className="sl-ai" id="cosmo">
        <div className="st-wrap">
          <div className="sl-head">
            <h2>{l('Cosmo can draft a change. Only you can make it.', 'Cosmo יכול להציע שינוי. רק אתם יכולים לבצע אותו.')}</h2>
            <p className="st-lead">{l(
              'The AI never writes straight to your map. It returns a typed list of changes, the map shows them as dashed outlines, and nothing is saved until you approve. The server then checks your permissions again, as if you had made the edit by hand.',
              'ה-AI אף פעם לא כותב ישירות למפה. הוא מחזיר רשימת שינויים מוגדרת, המפה מציגה אותם בקו מקווקו, ושום דבר לא נשמר עד שמאשרים. אחר כך השרת בודק שוב את ההרשאות, כאילו ערכתם ביד.',
            )}</p>
          </div>
          <CosmoDemo
            note={l(
              'Call with Maya went well. She’ll send the final logo on Tuesday. Dan can’t start the landing page until it arrives.',
              'השיחה עם מאיה הלכה טוב. היא תשלח את הלוגו הסופי ביום שלישי. דן לא יכול להתחיל את דף הנחיתה עד שהוא יגיע.',
            )}
            items={[
              { kind: 'person', title: l('Maya', 'מאיה'), why: l('the call was with', 'השיחה הייתה עם') },
              { kind: 'file', title: l('Final logo, Tuesday', 'לוגו סופי, יום שלישי'), why: l('she will send', 'היא תשלח') },
              { kind: 'task', title: l('Landing page (Dan)', 'דף נחיתה (דן)'), why: l('is waiting for the logo', 'מחכה ללוגו') },
            ]}
            copy={{
              noteTitle: l('Note after a call', 'הערה אחרי שיחה'),
              ask: l('Ask Cosmo to map this', 'לבקש מ-Cosmo למפות'),
              approve: l('Approve', 'אישור'),
              discard: l('Discard', 'לוותר'),
              undo: l('Undo', 'ביטול השינוי'),
              idle: l('One messy note. Three things are hiding in it.', 'הערה אחת מבולגנת. מסתתרים בה שלושה דברים.'),
              proposed: l('A draft. Dashed means nothing has been saved.', 'זו טיוטה. קו מקווקו אומר ששום דבר עוד לא נשמר.'),
              applied: l('Saved to the map, and it can still be undone.', 'נשמר במפה, ועדיין אפשר לבטל.'),
            }} />
          <p className="st-note">{l('A simplified demo of the approval flow. No model runs on this page.', 'הדגמה מפושטת של תהליך האישור. בעמוד הזה לא רץ מודל.')}</p>
        </div>
      </section>

      <section className="sl-sync" id="sync">
        <div className="st-wrap">
          <div className="sl-head">
            <h2>{l('Edit on a train, in a tunnel, with no signal', 'לערוך ברכבת, במנהרה, בלי קליטה')}</h2>
            <p className="st-lead">{l(
              'A map feels broken if every drag waits for a server. So each edit happens on your device first, and the server has the final word when it hears about it.',
              'מפה שמחכה לשרת בכל גרירה מרגישה שבורה. לכן כל עריכה קורית קודם במכשיר, ולשרת יש את המילה האחרונה כשהיא מגיעה אליו.',
            )}</p>
          </div>
          <ol>
            {[
              [l('You move a card', 'מזיזים כרטיס'), l('The screen changes at once.', 'המסך משתנה מיד.')],
              [l('The device saves it', 'המכשיר שומר'), l('Closing the tab loses nothing.', 'גם אם סוגרים את הלשונית, כלום לא נאבד.')],
              [l('Edits go up in order', 'העריכות עולות לפי הסדר'), l('When there is a connection again.', 'כשהחיבור חוזר.')],
              [l('The server checks your role', 'השרת בודק הרשאה'), l('A viewer’s edit is refused here.', 'עריכה של צופה נדחית כאן.')],
              [l('Everyone else pulls', 'כל השאר מושכים'), l('They get only what changed.', 'הם מקבלים רק את מה שהשתנה.')],
            ].map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>

      <Decisions he={he} id="decisions" title={l('Three choices, and what each one cost', 'שלוש בחירות, ומה כל אחת עלתה')} items={[
        {
          title: l('The map is the only source of truth', 'המפה היא מקור האמת היחיד'),
          body: l('A saved view stores a question, such as “tasks blocked this week”, never a copy of the answer. Two views can’t disagree.', 'תצוגה שמורה מחזיקה שאלה, כמו ״משימות שתקועות השבוע״, ולעולם לא העתק של התשובה. שתי תצוגות לא יכולות לסתור זו את זו.'),
          price: l('every view has to be computed fast enough to feel stored.', 'כל תצוגה צריכה להיות מחושבת מספיק מהר כדי להרגיש שמורה.'),
        },
        {
          title: l('One way in for people, Cosmo and outside tools', 'כניסה אחת לאנשים, ל-⁠Cosmo ולכלים חיצוניים'),
          body: l('The interface, the AI agent and the MCP connection all call the same operations, with the same permission checks. A rule is written once.', 'הממשק, סוכן ה-AI וחיבור ה-MCP קוראים לאותן פעולות, עם אותן בדיקות הרשאה. כל כלל נכתב פעם אחת.'),
          price: l('no shortcuts. A quick AI feature still needs a proper operation underneath.', 'אין קיצורי דרך. גם פיצ׳ר AI קטן צריך מתחתיו פעולה מסודרת.'),
        },
        {
          title: l('Live messages are hints, not data', 'הודעות בזמן אמת הן רמז, לא מידע'),
          body: l('A realtime message only says “something changed, go and look”. If one gets lost, the next pull still brings the edit.', 'הודעה בזמן אמת רק אומרת ״משהו השתנה, כדאי לבדוק״. אם אחת הולכת לאיבוד, המשיכה הבאה עדיין מביאה את העריכה.'),
          price: l('one extra request before a teammate’s change appears.', 'בקשה נוספת אחת לפני שרואים שינוי של חבר צוות.'),
        },
      ]} />
    </>
  );
}
