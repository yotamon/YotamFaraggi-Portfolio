import Image from 'next/image';
import { Decisions, Facts, pick, type StoryProps } from './parts';
import PileDemo from './PileDemo';
import Shot from './Shot';
import './pileheads.css';

const art = '/images/work/pileheads';
/** Moves per two-player match, from the repository's seeded simulation run. */
const lengths: { key: string; en: string; he: string; classic: number; duel: number }[] = [
  { key: 'mean', en: 'Average match', he: 'משחק ממוצע', classic: 131, duel: 100 },
  { key: 'p50', en: 'Half end within', he: 'חצי מסתיימים עד', classic: 101, duel: 91 },
  { key: 'p95', en: '95 in 100 end within', he: '95 מתוך 100 מסתיימים עד', classic: 289, duel: 166 },
  { key: 'p99', en: '99 in 100 end within', he: '99 מתוך 100 מסתיימים עד', classic: 549, duel: 244 },
];

/** PILEHEADS: a loud comic poster that turns into an engineering story. */
export default function PileheadsStory({ project, he }: StoryProps) {
  const l = pick(he);
  const close = l('Close', 'סגירה');
  return (
    <>
      <section className="ph-hero">
        <div className="st-wrap">
          <Image className="ph-logo" src={`${art}/logo.webp`} alt="PILEHEADS" width={1000} height={557} sizes="260px" />
          <h1><span>{l('Good cards.', 'קלפים טובים.')}</span> <span>{l('Bad decisions.', 'החלטות רעות.')}</span></h1>
          <div className="ph-hero-foot">
            <p className="st-lead">{l(
              'A card game I invented, and the browser table it runs on. Match or beat the pile, get rid of your cards, and make sure the mess lands on someone else.',
              'משחק קלפים שהמצאתי, והשולחן בדפדפן שעליו הוא רץ. מניחים קלף שווה או גבוה מהערימה, נפטרים מהקלפים, ודואגים שהבלגן ינחת על מישהו אחר.',
            )}</p>
            <a className="ph-button" href={project.liveUrl} target="_blank" rel="noreferrer">{l('Play it now', 'לשחק עכשיו')}</a>
          </div>
        </div>
        <div className="ph-fan" aria-hidden="true">
          {[4, 13, 9, 11, 14, 6, 10, 15, 2].map(card => <Image key={card} src={`${art}/face-${card}.webp`} alt="" width={280} height={394} sizes="(max-width: 860px) 32vw, 230px" priority={card === 14} />)}
        </div>
      </section>

      <Facts project={project} he={he}
        role={l('Inventor and founder. Rules, product, interface, game engine and multiplayer server.', 'ממציא ומייסד. חוקים, מוצר, ממשק, מנוע המשחק ושרת המולטיפלייר.')}
        status={l('In active playtesting, free to play in the browser. The printed edition isn’t on sale yet.', 'בשלב פלייטסט פעיל, פתוח למשחק חינם בדפדפן. המהדורה המודפסת עוד לא נמכרת.')}
        links={<>
          <a href="https://pileheads.com/deck" target="_blank" rel="noreferrer">{l('See all 58 cards', 'לכל 58 הקלפים')}</a>
          <a href="https://pileheads.com/how-to-play" target="_blank" rel="noreferrer">{l('Read the rules', 'לחוקי המשחק')}</a>
        </>} />

      <section className="ph-table">
        <div className="st-wrap">
          <div className="ph-table-copy">
            <h2>{l('A table, not a dashboard', 'שולחן, לא לוח בקרה')}</h2>
            <p className="st-lead">{l(
              'Two to five players, bots included, ten to twenty minutes. Everything you need to decide is on the felt: the pile, the limit, your hand, and how close the others are to getting out.',
              'שניים עד חמישה שחקנים, גם מול בוטים, עשר עד עשרים דקות. כל מה שצריך כדי להחליט נמצא על הלבד: הערימה, המגבלה, היד שלכם, וכמה האחרים קרובים לסיום.',
            )}</p>
          </div>
          <Shot className="ph-desktop" src="/images/work/pileheads-table.webp" width={2000} height={1250} sizes="(max-width: 860px) 94vw, 76vw" closeLabel={close}
            alt={l('A PILEHEADS match in the browser: the shared pile in the middle of a green felt table and the player’s hand below', 'משחק PILEHEADS בדפדפן: הערימה המשותפת במרכז שולחן לבד ירוק והיד של השחקן למטה')} />
          <Shot className="ph-phone" src="/images/work/pileheads-phone.webp" width={824} height={1760} sizes="(max-width: 860px) 44vw, 20vw" closeLabel={close}
            alt={l('The same match on a phone, with the hand within thumb reach', 'אותו משחק בטלפון, עם היד במרחק אגודל')} />
        </div>
      </section>

      <section className="ph-move">
        <div className="st-wrap">
          <h2>{l('The pile says 9 or higher. You have four bad ideas.', 'הערימה דורשת 9 ומעלה. יש לכם ארבעה רעיונות רעים.')}</h2>
          <PileDemo
            moves={[
              { id: 'reset', face: 10, name: 'RESET', title: l('Reset: the limit is gone', 'Reset: המגבלה נעלמת'), text: l('The pile stays. The next player can put down any card, which is a gift if they were stuck.', 'הערימה נשארת. השחקן הבא יכול להניח כל קלף, וזו מתנה אם הוא היה תקוע.') },
              { id: 'ghost', face: 11, name: 'GHOST', title: l('Ghost: nothing changes', 'Ghost: שום דבר לא משתנה'), text: l('You got rid of a card and the limit is still 9 or higher. Now it’s someone else’s problem.', 'נפטרתם מקלף והמגבלה עדיין 9 ומעלה. עכשיו זו בעיה של מישהו אחר.') },
              { id: 'burn', face: 14, name: 'BURN', title: l('Burn: the pile is out', 'Burn: הערימה נשרפת'), text: l('The whole pile leaves the game and you play again. Save it for when the pile is heading your way.', 'כל הערימה יוצאת מהמשחק ואתם משחקים שוב. שווה לשמור לרגע שהערימה בדרך אליכם.') },
              { id: 'dump', face: 15, name: 'DUMP', title: l('Dump: they take the pile', 'Dump: הערימה אליהם'), text: l('Your rival picks up everything, unless they have an answer in hand. There are only two of these in the deck.', 'היריב אוסף הכול, אלא אם יש לו תשובה ביד. יש רק שניים כאלה בחפיסה.') },
            ]}
            copy={{
              hand: l('Your hand', 'היד שלכם'), rival: l('Your rival', 'היריב'), rivalEmpty: l('Three cards left', 'נשארו שלושה קלפים'), rivalPile: l('Three more cards to get rid of', 'עוד שלושה קלפים להיפטר מהם'),
              pile: l('The pile: 4, 7 and 9', 'הערימה: 4, 7 ו-9'), empty: l('Empty pile', 'ערימה ריקה'), limit: l('9 or higher', '9 ומעלה'), noLimit: l('Any card', 'כל קלף'),
              start: l('Pick a card', 'בחרו קלף'), startText: l('All four are legal here. Each one leaves a different table behind.', 'כל הארבעה חוקיים כאן. כל אחד משאיר אחריו שולחן אחר.'), again: l('Try another move', 'לנסות מהלך אחר'),
            }} />
        </div>
      </section>

      <section className="ph-secret">
        <div className="st-wrap">
          <div>
            <h2>{l('You can’t cheat by opening the dev tools', 'אי אפשר לרמות עם כלי המפתחים')}</h2>
            <p className="st-lead">{l(
              'Your browser asks to make a move. The server decides if it’s legal, updates the match, and sends every player a different version of it. A rival’s hand never reaches your device, so there is nothing to find.',
              'הדפדפן מבקש לבצע מהלך. השרת מחליט אם הוא חוקי, מעדכן את המשחק, ושולח לכל שחקן גרסה אחרת שלו. היד של היריב לא מגיעה למכשיר שלכם, אז אין מה למצוא.',
            )}</p>
            <p>{l(
              'Animation follows the same rule. A card flies only after the server has confirmed the move, so the picture can never run ahead of the match.',
              'גם האנימציה עובדת לפי הכלל הזה. קלף עף רק אחרי שהשרת אישר את המהלך, כך שהתמונה לא יכולה להקדים את המשחק.',
            )}</p>
          </div>
          <div className="ph-views">
            {[
              { who: l('What your browser gets', 'מה הדפדפן שלכם מקבל'), mine: [8, 11, 2], yours: null },
              { who: l('What your rival’s browser gets', 'מה הדפדפן של היריב מקבל'), mine: null, yours: [5, 15, 0] },
            ].map(view => (
              <figure key={view.who}>
                <figcaption>{view.who}</figcaption>
                {[{ name: l('You', 'אתם'), cards: view.mine }, { name: l('Rival', 'היריב'), cards: view.yours }].map(row => (
                  <div key={row.name}>
                    <span>{row.name}</span>
                    {(row.cards ?? [-1, -2, -3]).map(card => (
                      <Image key={card} src={card < 0 ? `${art}/back.webp` : `${art}/face-${card}.webp`} alt="" width={280} height={394} sizes="110px" />
                    ))}
                  </div>
                ))}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ph-sim">
        <div className="st-wrap">
          <Image className="ph-explorer" src={`${art}/state-explorer-lost.webp`} alt="" width={590} height={405} sizes="260px" />
          <h2>{l('Some two-player matches wouldn’t end. So I played 80,000 of them.', 'היו משחקי זוגות שלא נגמרו. אז הרצתי 80,000 משחקים.')}</h2>
          <div className="ph-sim-grid">
            <div>
              <p className="st-lead">{l(
                'The rules engine runs without a browser, so bots can play whole matches from a fixed seed. That let me compare the classic ending with a new one, Final Duel, on exactly the same deals.',
                'מנוע החוקים רץ גם בלי דפדפן, אז בוטים יכולים לשחק משחקים שלמים מתוך חלוקה קבועה. כך השוויתי את הסיום הקלאסי לסיום חדש, Final Duel, על אותן חלוקות בדיוק.',
              )}</p>
              <p>{l(
                'The average barely mattered. The long tail did: 16 classic matches were still going after 1,800 steps. Dealt the same cards, Final Duel finished every one of them in 88 to 363.',
                'הממוצע כמעט לא היה חשוב. הזנב הארוך כן: 16 משחקים קלאסיים עוד רצו אחרי 1,800 צעדים. עם אותם קלפים, Final Duel סיים את כולם תוך 88 עד 363 צעדים.',
              )}</p>
              <p>{l(
                'I still kept it optional. Bots can tell me a match is shorter. They can’t tell me it’s more fun.',
                'ובכל זאת השארתי אותו כאפשרות. בוטים יכולים להגיד לי שהמשחק קצר יותר. הם לא יכולים להגיד לי שהוא כיפי יותר.',
              )}</p>
            </div>
            <figure className="ph-chart">
              <h3>{l('Moves in a two-player match', 'מספר המהלכים במשחק לשניים')}</h3>
              <ul className="ph-key" aria-hidden="true"><li data-series="classic">{l('Classic ending', 'סיום קלאסי')}</li><li data-series="duel">Final Duel</li></ul>
              <table>
                <thead className="st-sr"><tr><th>{l('Measure', 'מדד')}</th><th>{l('Classic ending', 'סיום קלאסי')}</th><th>Final Duel</th></tr></thead>
                <tbody>
                  {lengths.map(row => (
                    <tr key={row.key}>
                      <th scope="row">{he ? row.he : row.en}</th>
                      {(['classic', 'duel'] as const).map(series => (
                        <td key={series} data-series={series} title={`${series === 'classic' ? l('Classic ending', 'סיום קלאסי') : 'Final Duel'}: ${row[series]} ${l('moves', 'מהלכים')}`}>
                          <span style={{ width: `${(row[series] / 549) * 86}%` }} /><b>{row[series]}</b>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <figcaption>{l('From 80,000 seeded bot matches: 10,000 for each rule at each table size, two to five players. The chart shows the two-player tables.', 'מתוך 80,000 משחקי בוטים: 10,000 לכל כלל ובכל גודל שולחן, משניים עד חמישה שחקנים. התרשים מציג את השולחנות לשניים.')}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <Decisions he={he} title={l('House rules for the code', 'חוקי הבית של הקוד')} items={[
        {
          title: l('The paper game comes first', 'קודם המשחק שעל הנייר'),
          body: l('If a rule needs a computer to keep track of it, it’s a bad rule. The browser version has to play exactly like 58 cards on a kitchen table.', 'אם צריך מחשב כדי לעקוב אחרי חוק, הוא חוק גרוע. הגרסה בדפדפן חייבת לשחק בדיוק כמו 58 קלפים על שולחן במטבח.'),
          price: l('ideas that only work on a screen don’t get in.', 'רעיונות שעובדים רק על מסך לא נכנסים.'),
        },
        {
          title: l('One engine for people, bots and tests', 'מנוע אחד לאנשים, לבוטים ולבדיקות'),
          body: l('The live server, the bots and the simulations import the same rules. The same seed and the same moves always give the same match, so a strange one can be replayed.', 'השרת החי, הבוטים והסימולציות משתמשים באותם חוקים. אותה חלוקה ואותם מהלכים נותנים תמיד אותו משחק, כך שאפשר לשחזר כל משחק מוזר.'),
          price: l('no randomness or clock may hide inside a rule.', 'אסור להחביא אקראיות או שעון בתוך חוק.'),
        },
        {
          title: l('Out-of-turn moves are still turns for the server', 'גם מהלך מחוץ לתור עובר דרך השרת'),
          body: l('SNAP and SLAM let you jump in when it isn’t your turn. Each move names the version of the table it was made on, so two people slamming at once can’t both win.', 'SNAP ו-SLAM מאפשרים לקפוץ למשחק מחוץ לתור. כל מהלך מציין על איזו גרסה של השולחן הוא נעשה, ולכן שניים שקופצים יחד לא יכולים לזכות שניהם.'),
          price: l('the slower player sees a polite refusal.', 'השחקן האיטי יותר מקבל סירוב מנומס.'),
        },
      ]} />
    </>
  );
}
