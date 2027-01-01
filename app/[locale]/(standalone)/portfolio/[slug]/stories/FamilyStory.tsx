import { withBasePath } from '@/config/site';
import { Decisions, Facts, pick, type StoryProps } from './parts';
import Shot from './Shot';
import './family.css';

const photo = (id: string) => withBasePath(`/faraggi-family/photos/${id}.jpg`);

/** The Faraggi family: an album, where the thread between people shows how sure we are. */
export default function FamilyStory({ project, he }: StoryProps) {
  const l = pick(he);
  const close = l('Close', 'סגירה');
  const lang = he ? 'he' : 'en';
  const url = `${project.liveUrl}?lang=${lang}`;
  const line: { name: string; when: string; where: string; text: string; sure: 'record' | 'likely' | 'inferred' }[] = [
    { name: l('Simon', 'סימון'), when: l('around 1750', 'בערך 1750'), where: l('Salonica', 'סלוניקי'), sure: 'record', text: l('In 1778 he is translating at the French consulate.', 'ב-1778 הוא מתרגם בקונסוליה הצרפתית.') },
    { name: l('Menahem', 'מנחם'), when: l('around 1780', 'בערך 1780'), where: l('Salonica', 'סלוניקי'), sure: 'record', text: l('Only his name is left, beside the names of his children.', 'נשאר רק השם שלו, ליד השמות של ילדיו.') },
    { name: l('Joseph, called Yossephatchi', 'יוסף, שקראו לו יוספאצ׳י'), when: l('around 1805', 'בערך 1805'), where: l('Serres', 'סרס'), sure: 'likely', text: l('Every Sunday he lent money to poor fathers, without interest. They paid it back on Friday.', 'בכל יום ראשון הלווה כסף בלי ריבית לאבות עניים. ביום שישי הם החזירו.') },
    { name: l('David', 'דוד'), when: l('around 1830', 'בערך 1830'), where: l('Serres', 'סרס'), sure: 'inferred', text: l('Married Esterina Ashkenazi. His father is the only man in the records who fits.', 'נשוי לאסתרינה אשכנזי. אביו הוא האדם היחיד ברשומות שמתאים.') },
    { name: l('Joseph', 'יוסף'), when: '\u20661888–1930\u2069', where: l('Serres, Komotini, Sofia', 'סרס, קומוטיני, סופיה'), sure: 'likely', text: l('The place and the name fit. He carries his grandfather’s name.', 'המקום והשם מתאימים. הוא קרוי על שם הסבא.') },
    { name: l('Maurice', 'מוריס'), when: l('born 1918', 'נולד ב-1918'), where: l('Komotini, then Haifa', 'קומוטיני, ואז חיפה'), sure: 'record', text: l('My grandfather. Born in Thrace, he raised his family in Haifa.', 'סבא שלי. נולד בתראקיה והקים משפחה בחיפה.') },
  ];
  const sure = { record: l('On record', 'מתועד'), likely: l('Likely', 'סביר'), inferred: l('Inferred', 'משוער') };
  const album = [
    { id: '22088b', name: l('Henriette, Istanbul, 1880', 'אנרייט, איסטנבול, 1880') },
    { id: '22086b', name: l('Menahem Ovadia, Salonica, 1898', 'מנחם עובדיה, סלוניקי, 1898') },
    { id: '22093b', name: l('Marcel walking to school, Salonica, 1915', 'מרסל בדרך לבית הספר, סלוניקי, 1915') },
    { id: '22091', name: l('Mathilde and Joseph Henri after their wedding, around 1906', 'מתילד ויוסף אנרי אחרי החתונה, בערך 1906') },
  ];
  const Photo = ({ id, name, eager }: { id: string; name: string; eager?: boolean }) => (
    <figure className="fa-photo">
      {/* Archive scans are served by the family site itself, outside the image optimizer. */}
      <span><img src={photo(id)} alt={name} loading={eager ? 'eager' : 'lazy'} decoding="async" /></span>
      <figcaption>{name}</figcaption>
    </figure>
  );

  return (
    <>
      <section className="fa-hero">
        <div className="st-wrap">
          <div>
            <h1>{l('I went looking for my name and found 179 people', 'חיפשתי את השם שלי ומצאתי 179 אנשים')}</h1>
            <p className="st-lead">{l(
              'Eight generations of the Faraggi family, from an interpreter in Ottoman Salonica to me. An interactive tree, album and map, where every link says how sure we can be.',
              'שמונה דורות של משפחת פרג׳י, ממתורגמן בסלוניקי העות׳מאנית ועד אליי. עץ, אלבום ומפה אינטראקטיביים, שבהם כל קשר אומר עד כמה אפשר להיות בטוחים בו.',
            )}</p>
            <a className="fa-button" href={url}>{l('Open the family tree', 'לפתוח את עץ המשפחה')}</a>
          </div>
          <div className="fa-spread">
            <Photo id="22089b" eager name={l('Vitali, Istanbul, 1900', 'ויטלי, איסטנבול, 1900')} />
            <Photo id="22079" eager name={l('Rachel at 22, Salonica, 1882', 'רחל בת 22, סלוניקי, 1882')} />
          </div>
        </div>
      </section>

      <Facts project={project} he={he}
        role={l('Design, data structure and editing, with Claude as the coding partner. The genealogy rests on years of work by Moshe Elie Faraggi and Anne-Marie Rychner-Faraggi.', 'עיצוב, מבנה הנתונים ועריכה, עם Claude כשותף לכתיבת הקוד. הגנאלוגיה נשענת על שנים של עבודה של משה אלי פרג׳י ואן-מארי ריכנר-פרג׳י.')}
        status={l('Live in Hebrew and English. 179 people, 38 sources, 17 photographs.', 'באוויר בעברית ובאנגלית. 179 אנשים, 38 מקורות, 17 תצלומים.')}
        links={<a href={url}>{l('Open the family tree', 'לפתוח את עץ המשפחה')}</a>} />

      <section className="fa-line">
        <div className="st-wrap">
          <div>
            <h2>{l('The thread from Simon to me', 'החוט מסימון אליי')}</h2>
            <p className="st-lead">{l(
              'Family trees like to look certain. This one doesn’t pretend. A solid thread has a document behind it, a dashed one is likely, and a dotted one is the best explanation we have.',
              'עצי משפחה אוהבים להיראות ודאיים. העץ הזה לא מעמיד פנים. לחוט רציף יש מסמך מאחוריו, חוט מקווקו הוא סביר, וחוט מנוקד הוא ההסבר הכי טוב שיש לנו.',
            )}</p>
          </div>
          <ol>
            {line.map(person => (
              <li key={person.name + person.when} data-sure={person.sure}>
                <h3>{person.name}</h3>
                <p className="fa-when">{person.when}, {person.where}</p>
                <p>{person.text}</p>
                <p className="fa-sure">{sure[person.sure]}</p>
              </li>
            ))}
            <li data-sure="me"><h3>{l('My father, and me', 'אבא שלי, ואני')}</h3><p>{l('This is where the archive ends and the phone calls begin.', 'כאן נגמר הארכיון ומתחילות שיחות הטלפון.')}</p></li>
          </ol>
        </div>
      </section>

      <section className="fa-tree">
        <div className="st-wrap">
          <figure>
            <Shot src={`/images/cv/portfolio/faraggi-tree-${lang}.webp`} width={1800} height={1250} sizes="(max-width: 860px) 100vw, 88vw" closeLabel={close}
              alt={l('The whole family as a fan: seven coloured branches with portraits on the rim', 'כל המשפחה כמניפה: שבעה ענפים צבעוניים עם דיוקנאות בשוליים')} />
            <figcaption>{l('Everyone at once. Each of the seven branches has a color, and the orange line is the direct one. Zoom in and names, dates and faces appear when there is room for them.', 'כולם יחד. לכל אחד משבעת הענפים יש צבע, והקו הכתום הוא הקו הישיר. כשמתקרבים, שמות, תאריכים ופנים מופיעים ברגע שיש להם מקום.')}</figcaption>
          </figure>
          <div className="fa-pair">
            <figure>
              <Shot src={`/images/cv/portfolio/faraggi-person-${lang}.webp`} width={1800} height={1250} sizes="(max-width: 860px) 100vw, 44vw" closeLabel={close}
                alt={l('Vitali’s card beside the tree, with his portrait, sources and a note on certainty', 'הכרטיס של ויטלי ליד העץ, עם דיוקן, מקורות והערה על מידת הוודאות')} />
              <figcaption>{l('Every person has a card with sources. When two sources disagree, it says so.', 'לכל אדם יש כרטיס עם מקורות. כששני מקורות חלוקים, זה כתוב.')}</figcaption>
            </figure>
            <figure>
              <Shot src={`/images/cv/portfolio/faraggi-map-${lang}.webp`} width={1800} height={1250} sizes="(max-width: 860px) 100vw, 44vw" closeLabel={close}
                alt={l('Map of the family’s moves from Salonica to Haifa', 'מפת הנדודים של המשפחה מסלוניקי לחיפה')} />
              <figcaption>{l('The same people on a map. Sometimes the family moved, and sometimes the border did.', 'אותם אנשים על מפה. לפעמים הם עברו מקום, ולפעמים הגבול הוא שזז.')}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="fa-album">
        <div className="st-wrap">
          <h2>{l('They dressed up for this', 'הם התלבשו יפה בשביל זה')}</h2>
          <p className="st-lead">{l(
            'Seventeen photographs were waiting in a Paris library, taken between 1880 and 1918. On the edge of one, someone wrote in French: grandmother Mallah, at 22.',
            'שבעה עשר תצלומים חיכו בספרייה בפריז, משנת 1880 עד 1918. בשולי אחד מהם מישהו כתב בצרפתית: סבתא מלאח, בת 22.',
          )}</p>
          <div className="fa-row">{album.map(item => <Photo key={item.id} {...item} />)}</div>
          <p className="st-note">{l('Photographs', 'תצלומים')}: <span lang="fr" dir="ltr">Bibliothèque de l’Alliance Israélite Universelle, CC BY-NC-SA 4.0</span></p>
        </div>
      </section>

      <Decisions he={he} title={l('Small site, careful choices', 'אתר קטן, בחירות זהירות')} items={[
        {
          title: l('Doubt is part of the data', 'הספק הוא חלק מהנתונים'),
          body: l('Each person’s link to their parents carries a level of certainty and a reason. The drawing reads it directly, so a guess can’t quietly turn into a fact.', 'לקשר של כל אדם להוריו יש רמת ודאות ונימוק. הציור קורא אותם ישירות, ולכן ניחוש לא יכול להפוך בשקט לעובדה.'),
          price: l('the line to my own great-great-grandfather isn’t solid.', 'גם הקו לסבא רבא רבא שלי לא רציף.'),
        },
        {
          title: l('Plain JavaScript and a canvas', 'JavaScript פשוט ו-canvas'),
          body: l('No framework and no build step. A relative should be able to open this in fifteen years. The canvas keeps zooming smooth with every branch on screen.', 'בלי framework ובלי תהליך בנייה. קרוב משפחה צריך להיות מסוגל לפתוח את זה גם בעוד חמש עשרה שנה. ה-canvas שומר על זום חלק גם כשכל הענפים על המסך.'),
          price: l('panning, labels and hit areas all had to be built for it.', 'גרירה, תוויות ואזורי לחיצה נבנו במיוחד.'),
        },
        {
          title: l('Claude wrote code, people vouch for facts', 'Claude כתב קוד, אנשים ערבים לעובדות'),
          body: l('Working with an AI made a family project possible in spare time. Every claim about a person still points to a source that someone can open.', 'עבודה עם AI אפשרה לבנות פרויקט משפחתי בזמן הפנוי. כל טענה על אדם עדיין מפנה למקור שאפשר לפתוח.'),
          price: l('every sentence needs somebody to check it.', 'כל משפט צריך מישהו שיבדוק אותו.'),
        },
      ]} />
    </>
  );
}
