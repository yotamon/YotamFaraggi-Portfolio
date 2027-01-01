import { Decisions, Facts, pick, type StoryProps } from './parts';
import RecordPlayer from './RecordPlayer';
import ReleaseScrubber from './ReleaseScrubber';
import './ensemblis.css';

/** Ensemblis: a record sleeve for a product in private beta, with its public site one click away. */
export default function EnsemblisStory({ project, he }: StoryProps) {
  const l = pick(he);
  return (
    <>
      <section className="en-hero">
        <div className="st-wrap">
          <div>
            <h1>{l('The song is finished. Now comes the work.', 'השיר גמור. עכשיו מתחילה העבודה.')}</h1>
            <p className="st-lead">{l(
              'Ensemblis is the place where an independent artist can run everything that happens after the last mix: the release, the content, the press, the ads and the distribution. The site is open to everyone. The product itself is in private beta.',
              'Ensemblis הוא המקום שבו אמן עצמאי מנהל את כל מה שקורה אחרי המיקס האחרון: הריליס, התוכן, התקשורת, הפרסום וההפצה. האתר פתוח לכולם, והמערכת עצמה בבטא סגורה.',
            )}</p>
            <a className="en-button" href={project.liveUrl} target="_blank" rel="noreferrer">{l('Visit the Ensemblis site', 'לאתר של Ensemblis')}</a>
          </div>
          <RecordPlayer play={l('Play', 'נגן')} pause={l('Pause', 'עצור')} title="Ensemblis" artist={l('Private beta', 'בטא סגורה')} />
        </div>
      </section>

      <Facts project={project} he={he}
        role={l('Founder. Concept, product design, AI workflows and full-stack engineering.', 'מייסד. קונספט, עיצוב מוצר, תהליכי AI ופיתוח מלא.')}
        status={l('Private beta. The site is public and the product needs an account. The drawings on this page are concept artwork.', 'בטא סגורה. האתר פתוח, והכניסה למערכת דורשת חשבון. האיורים בעמוד הזה הם קונספט.')} />

      <section className="en-sides">
        <div className="st-wrap">
          <div>
            <h2>{l('Side A: what it’s like today', 'צד א׳: איך זה היום')}</h2>
            <ol>
              {[
                [l('The date is in a calendar', 'התאריך נמצא ביומן'), l('and nothing else knows about it', 'ושום דבר אחר לא יודע עליו')],
                [l('The artwork is in a chat', 'העטיפה נמצאת בצ׳אט'), l('in three versions', 'בשלוש גרסאות')],
                [l('The credits are in someone’s head', 'הקרדיטים בראש של מישהו'), l('until the distributor asks', 'עד שהמפיץ מבקש')],
                [l('The posts are written the night before', 'הפוסטים נכתבים בלילה שלפני'), l('by a tired musician', 'על ידי מוזיקאי עייף')],
                [l('The numbers arrive later', 'המספרים מגיעים אחר כך'), l('when nobody is looking', 'כשאף אחד כבר לא מסתכל')],
              ].map(([title, text]) => <li key={title}><strong>{title}</strong> <span>{text}</span></li>)}
            </ol>
          </div>
          <div>
            <h2>{l('Side B: what I’m building', 'צד ב׳: מה אני בונה')}</h2>
            <ol>
              {[
                [l('The release is the center', 'הריליס הוא המרכז'), l('and every task hangs from its date', 'וכל משימה תלויה בתאריך שלו')],
                [l('One home for the material', 'בית אחד לחומרים'), l('so there is a final version', 'כך שיש גרסה סופית')],
                [l('AI that prepares', 'AI שמכין'), l('a draft to react to, in the artist’s voice', 'טיוטה להגיב אליה, בקול של האמן')],
                [l('People who decide', 'אנשים שמחליטים'), l('nothing goes out on its own', 'שום דבר לא יוצא לבד')],
                [l('What worked last time', 'מה עבד בפעם הקודמת'), l('at the start of the next plan', 'בתחילת התוכנית הבאה')],
              ].map(([title, text]) => <li key={title}><strong>{title}</strong> <span>{text}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="en-plan">
        <div className="st-wrap">
          <h2>{l('One song, twelve weeks, five jobs at once', 'שיר אחד, שנים עשר שבועות, חמש עבודות במקביל')}</h2>
          <ReleaseScrubber
            lanes={[
              { name: l('Release', 'ריליס'), from: -8, to: 0, task: l('Lock the master, the credits and the date', 'לסגור מאסטר, קרדיטים ותאריך') },
              { name: l('Content', 'תוכן'), from: -6, to: 3, task: l('Cut the video, draft the posts', 'לערוך את הווידאו, לנסח פוסטים') },
              { name: l('Press', 'תקשורת'), from: -5, to: 1, task: l('Write to the people who would care', 'לכתוב למי שזה ידבר אליו') },
              { name: l('Distribution', 'הפצה'), from: -4, to: 0, task: l('Deliver to the stores and check every field', 'למסור לחנויות ולבדוק כל שדה') },
              { name: l('Marketing', 'שיווק'), from: -2, to: 4, task: l('Put a small budget behind what works', 'לשים תקציב קטן מאחורי מה שעובד') },
            ]}
            phases={[
              { until: -7, title: l('It’s quiet, and that’s misleading', 'שקט, וזה מטעה'), text: l('One job is open. This is when the plan should be made, and when it feels least urgent.', 'עבודה אחת פתוחה. עכשיו צריך לתכנן, ודווקא עכשיו זה מרגיש הכי פחות דחוף.') },
              { until: -5, title: l('The jobs start to overlap', 'העבודות מתחילות לחפוף'), text: l('Press needs artwork. Artwork needs a title. Someone has to know what is waiting for what.', 'התקשורת צריכה עטיפה. העטיפה צריכה שם. מישהו צריך לדעת מה מחכה למה.') },
              { until: -3, title: l('Mistakes become expensive', 'טעויות מתחילות לעלות ביוקר'), text: l('A wrong credit sent to the stores now takes a long time to fix.', 'קרדיט שגוי שנשלח עכשיו לחנויות לוקח הרבה זמן לתקן.') },
              { until: 0, title: l('Everything is open at once', 'הכול פתוח בבת אחת'), text: l('All five jobs land on one person, who would also like to rehearse.', 'כל חמש העבודות נוחתות על אדם אחד, שרוצה גם לעשות חזרות.') },
              { until: 4, title: l('The part everyone skips', 'החלק שכולם מדלגים עליו'), text: l('The song is out and the energy is gone. What gets written down now makes the next release easier.', 'השיר בחוץ והאנרגיה נגמרה. מה שנרשם עכשיו יקל על הריליס הבא.') },
            ]}
            copy={{
              slider: l('Week around the release', 'שבוע ביחס לריליס'), before: l('{n} weeks to go', 'עוד {n} שבועות'), release: l('Release week', 'שבוע הריליס'), after: l('{n} weeks after', '{n} שבועות אחרי'),
              quiet: l('Nothing open', 'אין משהו פתוח'), next: l('Move one week', 'שבוע קדימה'),
            }} />
          <p className="st-note">{l('A concept drawing of the planning model, not a screenshot. The weeks are an example.', 'איור קונספט של מודל התכנון, לא צילום מסך. השבועות הם דוגמה.')}</p>
        </div>
      </section>

      <Decisions he={he} title={l('What I’ve decided before opening it up', 'מה החלטתי עוד לפני הפתיחה לכולם')} items={[
        {
          title: l('AI does the preparation, not the art', 'ה-AI עושה את ההכנות, לא את האמנות'),
          body: l('Artists don’t need a machine to write their song. They need the other forty tasks to stop eating the week. Drafts, checklists and metadata are fair game.', 'אמנים לא צריכים מכונה שתכתוב להם את השיר. הם צריכים שארבעים המשימות האחרות יפסיקו לאכול להם את השבוע. טיוטות, רשימות ומטא-דאטה הם המקום הנכון.'),
          price: l('the flashiest demo is one I won’t build.', 'על ההדגמה הכי נוצצת אני מוותר.'),
        },
        {
          title: l('The release is the unit, not the post', 'היחידה היא הריליס, לא הפוסט'),
          body: l('Most tools start from a channel and a content calendar. Starting from the song means every task can answer one question: what is this for?', 'רוב הכלים מתחילים מערוץ ומלוח תוכן. כשמתחילים מהשיר, כל משימה יכולה לענות על שאלה אחת: בשביל מה זה?'),
          price: l('artists who only want a scheduler will find it heavy.', 'מי שרוצה רק לתזמן פוסטים ירגיש שזה כבד.'),
        },
        {
          title: l('The site is open, the product isn’t yet', 'האתר פתוח, המערכת עוד לא'),
          body: l('The site plays a real released song and says plainly which analysis is illustrative. There are no invented user numbers. I’m happy to sign in and walk through the working product in a conversation.', 'באתר מתנגן שיר אמיתי שכבר יצא, וכתוב בו במפורש איזה ניתוח הוא להמחשה. אין בו מספרי משתמשים מומצאים. בשיחה אשמח להתחבר ולעבור יחד על המערכת עצמה.'),
          price: l('you have to ask me for the full tour.', 'כדי לראות הכול צריך לבקש ממני סיור.'),
        },
      ]} />
    </>
  );
}
