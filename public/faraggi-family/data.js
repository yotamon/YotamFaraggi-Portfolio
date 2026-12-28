// Place names with coordinates.
const GAZ = `חיפה,haifa,32.79,34.99|תל אביב,tel aviv,תל אביב-יפו,תל-אביב,32.08,34.78|ירושלים,jerusalem,31.78,35.22|יפו,jaffa,32.05,34.75|באר שבע,beer sheva,beersheba,31.25,34.79|צפת,safed,tzfat,32.96,35.50|טבריה,tiberias,32.79,35.53|חברון,hebron,31.53,35.10|פתח תקווה,petah tikva,32.09,34.89|ראשון לציון,rishon lezion,31.97,34.79|רחובות,rehovot,31.89,34.81|נתניה,netanya,32.33,34.86|חולון,holon,32.01,34.78|רמת גן,ramat gan,32.07,34.82|אשדוד,ashdod,31.80,34.65|אשקלון,ashkelon,31.67,34.57|עכו,acre,akko,32.93,35.08|נהריה,nahariya,33.01,35.10|חדרה,hadera,32.44,34.92|זכרון יעקב,zichron yaakov,32.57,34.95|ישראל,israel,31.5,34.9
|ורשה,warsaw,warszawa,52.23,21.01|לודז',לודז׳,לודז,lodz,łódź,51.76,19.46|קרקוב,krakow,kraków,cracow,50.06,19.94|לובלין,lublin,51.25,22.57|ביאליסטוק,bialystok,białystok,53.13,23.16|פיוטרקוב,piotrkow,piotrków,51.40,19.70|קאליש,kalisz,51.76,18.09|פולין,poland,polska,52.1,19.4|לבוב,lviv,lwow,lwów,lemberg,49.84,24.03|אודסה,odessa,odesa,46.48,30.73|קייב,kiev,kyiv,50.45,30.52|צ'רנוביץ,צ׳רנוביץ,czernowitz,chernivtsi,48.29,25.94|אוקראינה,ukraine,49,31|וילנה,vilna,vilnius,וילנא,54.69,25.28|קובנה,kaunas,kovno,54.90,23.90|ליטא,lithuania,55.2,23.9|מינסק,minsk,53.90,27.57|פינסק,pinsk,52.12,26.10|בלארוס,belarus,53.7,28|ריגה,riga,56.95,24.11|מוסקבה,moscow,55.76,37.62|סנקט פטרבורג,saint petersburg,st petersburg,leningrad,59.94,30.31|רוסיה,russia,56,40|קישינב,kishinev,chisinau,47.01,28.86
|בוקרשט,bucharest,44.43,26.10|יאסי,iasi,iași,jassy,47.16,27.59|קלוז',cluj,kolozsvar,46.77,23.59|רומניה,romania,45.9,25|בודפשט,budapest,47.50,19.04|הונגריה,hungary,47.2,19.5|פראג,prague,praha,50.08,14.44|ברטיסלבה,bratislava,pressburg,48.15,17.11|וינה,vienna,wien,48.21,16.37|אוסטריה,austria,47.6,14.1|ברלין,berlin,52.52,13.41|פרנקפורט,frankfurt,50.11,8.68|המבורג,hamburg,53.55,9.99|גרמניה,germany,deutschland,51,10|אמסטרדם,amsterdam,52.37,4.90|פריז,paris,48.86,2.35|מרסיי,marseille,43.30,5.37|צרפת,france,46.6,2.5|לונדון,london,51.51,-0.13|מנצ'סטר,manchester,53.48,-2.24|אנגליה,england,united kingdom,uk,52.5,-1.5|רומא,rome,roma,41.90,12.50|ונציה,venice,venezia,45.44,12.32|ליוורנו,livorno,43.55,10.31|איטליה,italy,42.8,12.6
|סלוניקי,thessaloniki,salonica,salonika,40.64,22.94|אתונה,athens,37.98,23.73|רודוס,rhodes,36.43,28.22|יוון,greece,39,22|איסטנבול,istanbul,constantinople,קושטא,41.01,28.98|איזמיר,izmir,smyrna,38.42,27.14|אדירנה,edirne,adrianople,41.68,26.56|טורקיה,turkey,39,35|סופיה,sofia,42.70,23.32|פלובדיב,plovdiv,42.14,24.75|בולגריה,bulgaria,42.7,25.5|סרייבו,sarajevo,43.86,18.41|בלגרד,belgrade,44.79,20.45
|בגדאד,baghdad,33.31,44.37|בצרה,basra,30.51,47.78|מוסול,mosul,36.34,43.13|ארביל,erbil,36.19,44.01|עיראק,iraq,33.2,43.7|טהרן,tehran,35.69,51.39|איספהאן,isfahan,32.65,51.67|שיראז,shiraz,29.59,52.58|משהד,mashhad,36.30,59.61|איראן,iran,persia,32.4,53.7|חלב,aleppo,36.20,37.16|דמשק,damascus,33.51,36.28|סוריה,syria,35,38.5|ביירות,beirut,33.89,35.50|לבנון,lebanon,33.9,35.8|צנעא,sanaa,sana'a,15.37,44.19|עדן,aden,12.79,45.02|תימן,yemen,15.6,47.6|בוכרה,bukhara,39.77,64.42|סמרקנד,samarkand,39.65,66.96|טשקנט,tashkent,41.30,69.24|טביליסי,tbilisi,41.72,44.79|באקו,baku,40.41,49.87|בומביי,mumbai,bombay,19.08,72.88|קוצ'ין,cochin,kochi,9.93,76.27
|קהיר,cairo,30.04,31.24|אלכסנדריה,alexandria,31.20,29.92|מצרים,egypt,27,30|טריפולי,tripoli,32.89,13.19|בנגאזי,benghazi,32.12,20.07|לוב,libya,27,17|תוניס,tunis,36.81,10.18|ג'רבה,djerba,33.81,10.85|תוניסיה,tunisia,34,9.5|אלג'יר,algiers,36.75,3.06|אוראן,oran,35.70,-0.63|אלג'יריה,algeria,30,3|קזבלנקה,casablanca,33.57,-7.59|פאס,fes,fez,fès,34.03,-5.00|מקנס,meknes,33.90,-5.55|מרקש,marrakesh,marrakech,31.63,-8.00|מוגדור,essaouira,mogador,31.51,-9.77|תטואן,tetouan,35.57,-5.37|רבאט,rabat,34.02,-6.84|טנג'יר,tangier,35.76,-5.83|מרוקו,morocco,31.8,-6.5|אדיס אבבה,addis ababa,9.03,38.74|גונדר,gondar,12.60,37.47|אתיופיה,ethiopia,9.1,40.5|יוהנסבורג,johannesburg,-26.20,28.05|קייפטאון,cape town,-33.92,18.42
|טולדו,toledo,39.86,-4.03|מדריד,madrid,40.42,-3.70|ברצלונה,barcelona,41.39,2.17|ספרד,spain,40,-3.7|ליסבון,lisbon,38.72,-9.14|ניו יורק,new york,brooklyn,40.71,-74.01|פילדלפיה,philadelphia,39.95,-75.17|בוסטון,boston,42.36,-71.06|שיקגו,chicago,41.88,-87.63|לוס אנג'לס,los angeles,34.05,-118.24|מיאמי,miami,25.76,-80.19|ארצות הברית,united states,usa,39.8,-98.6|טורונטו,toronto,43.65,-79.38|מונטריאול,montreal,45.50,-73.57|קנדה,canada,56,-100|בואנוס איירס,buenos aires,-34.60,-58.38|ארגנטינה,argentina,-35,-65|סאו פאולו,sao paulo,são paulo,-23.55,-46.63|מקסיקו סיטי,mexico city,19.43,-99.13|מלבורן,melbourne,-37.81,144.96|סידני,sydney,-33.87,151.21`;

const GEO = new Map();
for (const row of GAZ.replace(/\n/g, '').split('|')) {
  const c = row.split(','), lon = +c.pop(), lat = +c.pop();
  for (const n of c) GEO.set(n.toLowerCase(), [lat, lon]);
}


// The Faraggi family, compiled from public sources. For living people only a name is kept.
for (const [n, a, b] of [['סרס', 41.09, 23.55], ['וולוס', 39.36, 22.94], ['לאריסה', 39.64, 22.42], ['טריקלה', 39.56, 21.77], ['מונסטיר', 41.03, 21.33], ['קומוטיני', 41.12, 25.40], ['קסטוריה', 40.52, 21.27], ['פלורינה', 40.78, 21.41], ['סקופיה', 42.00, 21.43], ['קאוולה', 40.94, 24.41], ['אבן יהודה', 32.27, 34.89], ['אסונסיון', -25.28, -57.63], ['סנטיאגו', -33.45, -70.67], ['בורדו', 44.84, -.58], ['לה בשלרי', 45.14, 1.17], ['אנסי', 45.90, 6.13], ['טרייסטה', 45.65, 13.77], ['פזארו', 43.91, 12.91], ["קיימברידג'", 52.21, .12], ['עומר', 31.27, 34.85], ['טרואל', 40.34, -1.11], ['סיציליה', 37.6, 14.0], ['דראמה', 41.15, 24.15], ['קילקיס', 40.99, 22.87], ['אתונה', 37.98, 23.73], ['וינה', 48.21, 16.37], ['זכרון יעקב', 32.57, 34.95], ['פלורידה', 28.0, -82.0]]) GEO.set(n, [a, b]);

const SRC = {
  aiu: { t: 'Photos, Fonds Isacco', by: 'הספרייה הדיגיטלית של כל ישראל חברים', e: 'Digital library of the Alliance Israélite Universelle', u: 'https://www.bibliotheque-numerique-aiu.org/records/picture?search=Faraggi&perpage=50&page=1' },
  covm: { t: 'The Jewish presence in Serres before the Holocaust', by: 'משה קונסטנטיניס, לפי כתב היד של מרקדו קובו (יוונית)', e: 'Moisis Konstantinis, after the manuscript of Mercado Covo (in Greek)', u: 'https://www.serres.gr/synedrio100/wp-content/uploads/2012/09/moisis-konstantinis.pdf' },
  ritz: { t: 'Jewish districts in Serres, 1839–1929', by: 'וסיליס ריצאלאוס (יוונית)', e: 'Vasilis Ritzaleos (in Greek)', u: 'https://www.serres.gr/synedrio100/wp-content/uploads/2012/09/vasilis-ritzaleos-1.pdf' },
  lion: { t: 'Jewish Serres and the Arabatzi quarter', by: 'Lionnews (יוונית)', e: 'Lionnews (in Greek)', u: 'https://lionnews.gr/ta-evraiika-kai-o-arabatzi-machalas-oi-istorikes-geitonies-ton-serron-kai-oi-mnimes-mias-allis-epochisfotovid/' },
  lfz: { t: 'The Jewish community of Serres', by: 'בלוג Αγάπη για τη Σιών, 2012 (יוונית)', e: 'Αγάπη για τη Σιών blog, 2012 (in Greek)', u: 'https://loveforzion.blogspot.com/2012/03/blog-post_09.html' },
  trw: { t: 'Vitali Hayim Faraci', by: 'ויקיפדיה הטורקית, לפי נעים גולריוז', e: 'Turkish Wikipedia, after Naim Güleryüz', u: 'https://tr.wikipedia.org/wiki/Vitali_Hayim_Faraci' },
  kil: { t: 'The Austrian-Greek Tobacco Warehouse, Kilkis', by: 'רשות העתיקות של קילקיס', e: 'Ephorate of Antiquities of Kilkis', u: 'https://www.efa-kilkis.gr/en/pois/ktirio-afstroellinikis-kapnapothikis/' },
  dra: { t: 'The springs of Agia Varvara, Drama', by: 'Clickatlife (יוונית)', e: 'Clickatlife (in Greek)', u: 'https://www.clickatlife.gr/taksidi/story/210342/xeimerini-bolta-stis-piges-tis-agias-barbaras-sti-drama' },
  dent: { t: 'Μωρίς Φαράτζη, since 1894', by: 'אתר החברה (יוונית)', e: 'Company website (in Greek)', u: 'https://faraggidigital.gr/about/' },
  yad: { t: 'Jewish partisans from Monastir', by: 'יד ושם', e: 'Yad Vashem', u: 'https://wwv.yadvashem.org/yv/en/exhibitions/communities/monastir/partisans.asp' },
  cen: { t: 'Roza Kamhi, a life story', by: 'Centropa', e: 'Centropa', u: 'https://www.centropa.org/en/biography/roza-kamhi' },
  camb: { t: 'Hebrew Manuscripts', by: 'ספריית אוניברסיטת קיימברידג׳', e: 'Cambridge University Library', u: 'https://cudl.lib.cam.ac.uk/collections/hebrew' },
  list: { t: 'רשימת משפחות פרג׳י בבלקן', by: 'משה אלי פרג׳י ואן־מארי ריכנר־פרג׳י', u: 'http://mamiris.com/UT.mirror/list.html' },
  guide: { t: 'משפחות פרג׳י וצאצאיהן בבלקן, מבוא', by: 'משה אלי פרג׳י', u: 'http://mamiris.com/UT.mirror/guide.html' },
  blog: { t: 'The Faraggi Families and their descendants', by: 'משה אלי פרג׳י, 2009', u: 'https://faraggifam.blogspot.com' },
  mon: { t: 'משפחת אליה רפאל פראג׳י, מונסטיר', by: 'אתר Cassorla, 2002', u: 'https://www.cassorla.net/ElieRFraggi.html' },
  covo: { t: 'משפחת קובו מסלוניקי', by: 'משה פרג׳י', u: 'http://mamiris.com/UT.mirror/covo.html' },
  serr: { t: 'Serrai, Encyclopaedia Judaica', by: 'Encyclopedia.com', u: 'https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/serrai' },
  hen: { t: 'Henriette Mathieu-Faraggi', by: 'ויקיפדיה', u: 'https://en.wikipedia.org/wiki/Henriette_Mathieu-Faraggi' },
  vit: { t: 'ויטלי פרג׳י, לפי האנציקלופדיה של ברוקהאוז־אפרון', by: 'Cyclowiki', u: 'https://cyclowiki.org/wiki/%D0%92%D0%B8%D1%82%D0%B0%D0%BB%D0%B8%D0%B9_%D0%A4%D0%B0%D1%80%D0%B0%D0%B4%D0%B6%D0%B8' },
  ehri: { t: 'אוסף סוחר הטבק דוד פרג׳י, ABE 631', by: 'ארכיון המדינה בקאוולה, דרך EHRI', u: 'https://portal.ehri-project.eu/units/gr-005715-abe_631' },
  cgj: { t: 'Faraggi family, from Salonica to Paris', by: 'אן־מארי ריכנר־פרג׳י, Revue du CGJ 139, 2019', u: 'https://www.genealoj.org/en/revue-cercle/journal-139' },
  tid: { t: 'ליפמן יהושע צוקרמן (אייזנברג)', by: 'דוד תדהר, אנציקלופדיה לחלוצי הישוב ובוניו, כרך א, 1947, עמ׳ 487–488', u: 'https://www.tidhar.tourolib.org/tidhar/view/1/487' },
  rish: { t: 'משפחות אבן יהודה: צוקרמן', by: 'מוזיאון בית ראשונים, אבן יהודה', u: 'https://rishonim-e-y.org.il/משפחות/משפחות-פ-צ' },
  gir: { t: 'Salih Gourdji', by: 'ויקיפדיה הצרפתית', e: 'French Wikipedia', u: 'https://fr.wikipedia.org/wiki/Salih_Gourdji' },
  girf: { t: 'Françoise Giroud', by: 'ויקיפדיה הצרפתית', e: 'French Wikipedia', u: 'https://fr.wikipedia.org/wiki/Fran%C3%A7oise_Giroud' },
  deaf: { t: 'Deaf people, sign language and communication in Ottoman and modern Turkey', by: 'מ׳ מיילס, 2009', e: 'M. Miles, 2009', u: 'https://www.independentliving.org/miles200907.html' },
  gak: { t: 'Photographic collections, State Archives of Serres', by: 'ארכיון המדינה בסרס (יוונית)', e: 'General State Archives, Serres (in Greek)', u: 'https://gak.ser.sch.gr/?page_id=66' },
  law: { t: 'The Jewish lawyers of Salonica, 1943', by: 'בלוג Παλαιά Βιβλία, 2014 (יוונית)', e: 'Παλαιά Βιβλία blog, 2014 (in Greek)', u: 'https://palaiabiblia.blogspot.com/2014/11/10-thessaloniki-jews-10-parva-iudaica.html' },
  bart: { t: 'איטה ברטוב, סיפור חיי', by: 'דור ההמשך של יוצאי מקדוניה בישראל, 2019', u: 'https://monastir.org.il/פרופילים/איטה-ברטוב/' },
  jct: { t: 'Letter to the Austro-Hellenic Tobacco Company, 24 December 1952', by: 'המאגר הדיגיטלי של קהילת יהודי סלוניקי (יוונית)', e: 'Digital repository of the Jewish Community of Thessaloniki (in Greek)', u: 'https://repository.jct.gr/en/items/5dbf9e91-7934-468f-9dd4-9178fd5b036b' },
  jctm: { t: 'Marriage record no. 170, Athens, 29 December 1946', by: 'המאגר הדיגיטלי של קהילת יהודי סלוניקי (יוונית)', e: 'Digital repository of the Jewish Community of Thessaloniki (in Greek)', u: 'https://repository.jct.gr/en/items/ba146076-4006-45c2-a189-7a98a403f132' },
  jcti: { t: 'Jews from Greece who fell in Israel’s war of 1948', by: 'המאגר הדיגיטלי של קהילת יהודי סלוניקי (יוונית)', e: 'Digital repository of the Jewish Community of Thessaloniki (in Greek)', u: 'https://repository.jct.gr/en/items/f90ea1b9-edfc-49b7-8bbf-5e1a69f60609' },
  eif: { t: 'Des noms de femmes scientifiques sur la tour Eiffel', by: 'עיריית פריז, 2026 (צרפתית)', e: 'City of Paris, 2026 (in French)', u: 'https://www.paris.fr/pages/bientot-des-noms-de-femmes-scientifiques-sur-la-tour-eiffel-30620' },
  bap: { t: 'Le faux certificat de baptême de Françoise Giroud', by: 'בלוג Étoile jaune, 2020 (צרפתית)', e: 'Étoile jaune blog, 2020 (in French)', u: 'https://etoilejaune-anniversaire.blogspot.com/2020/08/le-faux-certificat-de-bapteme-de.html' },
  der: { t: 'Meclis-i Mebusan elections, 1908–1914', by: 'DergiPark (טורקית)', e: 'DergiPark (in Turkish)', u: 'https://dergipark.org.tr/tr/download/article-file/9934' },
  far: { t: 'Faraj ben Salim', by: 'ויקיפדיה', e: 'Wikipedia', u: 'https://en.wikipedia.org/wiki/Faraj_ben_Salim' },
  dna: { t: 'Faraggi origins', by: 'פרויקט ה־DNA של פליס בדפורד', u: 'https://www.familytreedna.com/groups/faraggi-origins/about/background' }
};

const BRANCH = {
  S: { n: 'סרס', full: 'ענף סימון: סלוניקי וסרס', h: 38 },
  O: { n: 'סלוניקי', full: 'ענף עובדיה: סלוניקי ופריז', h: 350 },
  I: { n: 'איסטנבול', full: 'ענף משה־אברהם: איסטנבול ופריז', h: 212 },
  V: { n: 'מונסטיר', full: 'ענף רפאל: וולוס, מונסטיר וחיפה', h: 128 },
  T: { n: 'טריקלה', full: 'ענף טריקלה: ירושלים, אסונסיון ובואנוס איירס', h: 268 },
  R: { n: 'מונסטיר ב׳', full: 'ענף רחמים: מונסטיר, ניו יורק וסנטיאגו', h: 175 },
  W: { n: 'וולוס', full: 'ענף מתתיה: וולוס וארצות הברית', h: 62 }
};

// id; name; sex; parent; link (a stated by the father's name, b likely, c inferred); born; died; spouse; work; places; note; flags (x = murdered in the Holocaust, s:<sources>)
const ROWS = `
# S
simon;סימון פרג'י;M;S;a;~1750;;;מתורגמן (דרגומן) בקונסוליה הצרפתית;סלוניקי;ב־1778 שימש מתורגמן בקונסוליה הצרפתית בסלוניקי. במסמכי הקונסוליה מ־1780 הוא רשום בשם Simon Farach, כלומר Farache, וזה אחד הרמזים לצורה הקדומה של שם המשפחה.;s:guide
menahem1;מנחם סימון פרג'י;M;simon;a;~1780;;;;סלוניקי;;
joseph1;יוסף מנחם פרג'י (יוספאצ'י);M;menahem1;b;~1805;;;נדבן;סרס;הראשון בקו הזה שרשום בסרס. בעיר קראו לו יוספאצ'י. לפי תולדות הקהילה של מרקדו קובו, בכל יום ראשון בבוקר הוא הלווה כסף בלי ריבית לאבות משפחה עניים. ביום שישי אחר הצהריים הם החזירו, וביום ראשון לקחו שוב. ככה עזר בלי להשפיל אף אחד.;s:covm lfz
rachelm;רחל מנחם פרג'י;F;menahem1;b;~1810;;;;;;
elie1;אלי מנחם פרג'י;M;menahem1;b;~1810;;;;;;
reynam;ריינה מנחם פרג'י;F;menahem1;b;~1810;;;;;;
isaac1;יצחק מנחם פרג'י;M;menahem1;b;~1815;;;;סלוניקי;;
haimj;חיים יוסף פרג'י;M;joseph1;b;~1820;;;חבר כי״ח;סרס;מופיע בעלון כל ישראל חברים מ־1866.;
moisej;משה יוסף פרג'י (מושונאצ'י);M;joseph1;a;~1820;;ג'מילה (סונחולה) פרג'י;סוחר טבק, קונסול אוסטרו־הונגריה, נשיא כי״ח בסרס;סרס;עמד בראש סניף כל ישראל חברים בסרס, ושמו מופיע בעלון הארגון מ־1865. מרקדו קובו מונה אותו עם האישים הבולטים של הקהילה, וכותב שהיה קונסול של אוסטרו־הונגריה.;s:covm trw
david1;דוד יוסף פרג'י;M;joseph1;c;~1830;;אסתרינה אשכנזי;חבר כי״ח;סרס;מופיע בעלון כל ישראל חברים מ־1882. שנת הלידה היא הערכה של עורכי הרשימה, שמזהירים שהטעות בהערכות יכולה להיות גדולה.;
menahemj;מנחם יוסף פרג'י;M;joseph1;b;~1830;;;;סרס;;
isaacj;יצחק יוסף פרג'י;M;joseph1;b;~1830;;;;סרס;;
samuelj;שמואל יוסף פרג'י;M;joseph1;c;~1830;;;;;;
reynad;ריינה דוד פרג'י;F;david1;c;~1870;1943;אברהם אשכנזי;;;נרצחה בשואה עם בעלה.;x
lead;לאה דוד פרג'י;F;david1;b;1872;1953;יוסף אברהם פרג'י;;סרס;נישאה בערך ב־1890 ליוסף אברהם פרג'י (1860–1943), סוחר הטבק שפרנס חלק גדול מהקהילה בסרס.;
mazald;מזלטוב דוד פרג'י;F;david1;b;1881;1943;יעקב אבאיו;;סרס;נרצחה בשואה עם בעלה, שנולד בערך ב־1880.;x
joseph2;יוסף דוד פרג'י;M;david1;b;1888;1930;אלווירה מיכאל;;סרס,קומוטיני,סופיה;נולד בסרס ועבר לבולגריה. בנו נולד ב־1918 בקומוטיני, שהייתה אז בשליטת בולגריה, ובתו ב־1923 בסופיה.;
maurice1;מוריס יוסף פרג'י;M;joseph2;a;1918;1982;כרמלה צוקרמן (1927–1981);;קומוטיני,חיפה;נולד בקומוטיני שבתראקיה ועלה לארץ. ילדיו נולדו בחיפה. אשתו כרמלה גדלה באבן יהודה, נכדה של איכר מזכרון יעקב.;s:rish tid
nelly;נלי יוסף פרג'י;F;joseph2;a;1923;;ניסים קריספין (1912–1986);;סופיה,תל אביב;המידע על הענף הזה הגיע לעורכי הרשימה מקרוב משפחה של בעלה.;
sefi;יוסף (ספי) פרג'י;M;maurice1;a;;;;;;;L
yotam;יותם פרג'י;M;sefi;a;;;;;;;L
sold;סול יוסף פרג'י;F;lead;c;1898;1986;יוסף סבתאי;;;;
davidj2;דוד יוסף פרג'י;M;lead;b;1900;1952;בלה אנג'ל;סגן נשיא חברת הטבק האוסטרו־יוונית;סרס,סלוניקי,אתונה,וינה;שרד את המלחמה, וב־1948 חי באתונה. ב־1950 הגיש דרך משרדי חברת הטבק בקשה על רכוש של קרוב שנספה. כשמת בווינה תרמה הנהלת החברה מיליון דרכמות למוסדות הצדקה של קהילת סלוניקי, לזכר סגן הנשיא שלה. לפני המלחמה בנה מחסני טבק והשכיר אותם לחברה, ואחד מהם עומד עד היום בקילקיס ומשמש מרכז תרבות. ייתכן שגם המסמכים בארכיון קאוולה הם שלו.;s:jct kil ehri
margj;מרגריט יוסף פרג'י;F;lead;a;8.1.1902;;אלבר כרמונה, אנרי מיכאל;;סרס,סלוניקי,אתונה,בוסטון;התאלמנה מאלבר כרמונה, וב־29 בדצמבר 1946 נישאה באתונה לאנרי מיכאל, יליד דראמה. ברישום הנישואים כתובים שמות הוריה, יוסף ולאה פרג'י, ומקום הלידה, סרס. במסמכי הקהילה שנת הלידה היא 1904.;s:jctm
vitali;ויטלי (חיים) פרג'י;M;moisej;a;13.5.1854;5.12.1918;אנרייט פרג'י, אידה אברמוביץ';עורך דין וציר בפרלמנט העות'מאני;סרס,איסטנבול;השתתף בתנועת הטורקים הצעירים, ונבחר לפרלמנט מטעם איסטנבול ב־1908 וב־1912. בבחירות של 1908 הופיע שמו ברשימות של שתי המפלגות היריבות. עמד בראש ועדת התקציב והיה היועץ המשפטי של מונופול הטבק. נקבר בבית העלמין היהודי האיטלקי בשישלי. ברשימת המשפחה הלידה היא ב־1 במאי, כנראה לפי הלוח היוליאני.;s:trw vit aiu der
josephm;יוסף משה פרג'י;M;moisej;b;~1850;;;;סרס;;
rachelmo;רחל משה פרג'י;F;moisej;a;1860;1941;נחמה מלאח (1850–1913);;סרס,סלוניקי;אחותו של ויטלי. נישאה לנחמה מלאח מסלוניקי, וגידלה את ילדיהם בווילה בשדרת המלכה אולגה. בנה יוסף (פפו) מלאח היה חבר הפרלמנט היווני. אתר משפחת עמר מביא תאריך פטירה מאוחר יותר, 18 בפברואר 1942.;s:aiu
isaacm2;יצחק משה פרג'י;M;moisej;b;~1860;;ריקטה צ'ניו;תעשיית הטבק;סרס,סלוניקי;ב־1927 חתם יצחק משה פרג'י בסרס על הסכם עם שותף נוצרי: הוא מקבל חצי ממגרש ברובע ארבטצי, והם בונים שם ביחד מחסן טבק.;s:ritz
victoria;ויקטוריה משה פרג'י;F;moisej;b;~1870;;;;סרס;;
henriv;יוסף אנרי ויטלי פרג'י;M;vitali;a;11.11.1878;30.1.1935;מתילד מלאח (1884–1961);אגרונום;סלוניקי,אלג'יריה;למד אגרונומיה בגריניון שבצרפת ועבד בענף הטבק בסלוניקי. ב־1906 נישא לבת דודתו מתילד מלאח. נפטר באלג'יר.;s:aiu
ernest;ארנסט ויטלי פרג'י;M;vitali;a;31.12.1879;26.8.1956;פורטונה סימון;מהנדס;סלוניקי,פריז;;
renev;רנה ויטלי פרג'י;M;vitali;a;22.5.1891;1976;;עורך דין;פריז;;
edith;אדית ויטלי פרג'י;F;vitali;a;4.9.1894;26.5.1971;יוסף (פפו) מלאח (1889–1982);;סלוניקי;נישאה לבן דודתה פפו מלאח, חבר הפרלמנט היווני מסלוניקי.;s:aiu
marcel;מרסל אנרי פרג'י;M;henriv;a;5.8.1909;1.9.1970;;מתרגם באו״ם;סלוניקי,ניו יורק;הילד מהתצלומים של 1915. כשגדל היה מתרגם ועורך באו״ם.;s:aiu
armand;ארמן אנרי פרג'י;M;henriv;a;30.4.1916;;;רופא;סלוניקי,פריז;בתו אן־מארי ריכנר־פרג'י כתבה על דרכה של המשפחה מסלוניקי לפריז, לפי שלושה דרכונים: עות'מאני, יווני וצרפתי.;s:cgj
michel;מישל ארנסט פרג'י;M;ernest;a;25.2.1913;1988;;מהנדס;פריז;;
henriette;אנרייט פרג'י;F;ernest;a;26.11.1915;6.4.1985;;פיזיקאית גרעין;פריז;עבדה עם אירן ז'וליו־קירי במכון הרדיום. ב־1971 הייתה לאישה הראשונה בראש החברה הצרפתית לפיזיקה, וב־1972 מונתה לראש המחלקה לפיזיקה גרעינית במרכז סאקלה. בינואר 2026 נכלל שמה ברשימה של 72 מדעניות ששמותיהן הוצעו למגדל אייפל.;s:hen eif
abrahame;אברהם אלי פרג'י;M;elie1;b;~1820;;;גזבר כי״ח בסרס;סרס;;
haime;חיים אלי פרג'י;M;elie1;b;~1830;;;רופא;;;
moisee;משה אלי פרג'י;M;elie1;b;~1830;;;;;;
regine;רג'ין אלי פרג'י;F;elie1;c;25.7.1848;;ז'אק פרג'י;;סרס;נישאה בערך ב־1867 לז'אק יצחק פרג'י, קרוב משפחה.;
jacquesi;ז'אק יצחק פרג'י;M;isaacj;b;11.11.1849;;רג'ין פרג'י;;סרס,איסטנבול;;
eliej;אלי ז'אק פרג'י;M;jacquesi;b;11.11.1869;27.1.1953;רחל פרג'י;;איסטנבול,פריז;;
josephja;יוסף ז'אק פרג'י;M;jacquesi;b;~1870;;;;סרס;;
alfred;אלפרד ז'אק פרג'י;M;jacquesi;b;~1880;~1960;;רופא שיניים;סרס,פריז;;
leaj;לאה ז'אק פרג'י;F;jacquesi;b;~1880;;יום טוב פרנסס;;;;
racheljq;רחל ז'אק פרג'י;F;jacquesi;b;~1880;;;;;;
lucien;לוסיין ז'אק פרג'י;M;jacquesi;b;~1887;~1964;אדית נחמיאס;;סרס,מדריד;;
rogerl;רוז'ה לוסיין פרג'י;M;lucien;b;8.11.1919;;;;;;
raphaele;רפאל אלי פרג'י;M;eliej;b;25.3.1902;1945;אירן דלקס;אדריכל;פריז;אדריכל בפריז. גורש ונרצח בשואה.;x
haimi;חיים יצחק פרג'י;M;isaac1;b;~1830;;;;;;
moisei;משה יצחק פרג'י;M;isaac1;b;~1840;~1890;רבקה רפאל;מתרגם;סלוניקי;;
menahemi;מנחם יצחק פרג'י;M;isaac1;b;~1840;;;;סלוניקי;;
eliai;אליה יצחק פרג'י;M;isaac1;b;~1850;;לאה נחמיאס;רופא ופרופסור באוניברסיטת איסטנבול;סלוניקי,איסטנבול;;
isaacmo;יצחק משה פרג'י;M;moisei;c;19.11.1882;1973;אידה מטלון;עורך דין;;;
leonm;לאון משה פרג'י;M;moisei;c;~1880;1945;רחל ששון;;סלוניקי;;
victore;ויקטור אליה פרג'י;M;eliai;b;12.6.1879;;;עורך דין;;;
elda;אלדה אליה פרג'י;F;eliai;b;9.9.1884;1959;סאלח גורדג'י;;סלוניקי,פריז;אמה של העיתונאית פרנסואז ז'ירו. התארסה בפריז ב־1908 לסאלח גורדג'י, מהטורקים הצעירים, שייסד אחר כך את סוכנות הטלגרף העות'מאנית. במרשם של לוזאן כתוב תאריך לידה אחר, 17 בספטמבר 1882. ב־1942 קיבלה מכומר צרפתי תעודת טבילה מזויפת, שהסתירה שהיא יהודייה.;s:gir bap
giroud;פרנסואז ז'ירו (ליאה פראנס גורדג'י);F;elda;a;21.9.1916;19.1.2003;;עיתונאית, מזכירת מדינה בממשלת צרפת;פריז;הבת של אלדה. נולדה בלוזאן, ממייסדי השבועון L'Express, ומ־1974 מזכירת המדינה הראשונה בצרפת לענייני נשים.;s:girf
# O
ovadia;עובדיה פרג'י;M;O;a;~1808;;;;סלוניקי;נישא בערך ב־1830.;
leao;לאה עובדיה פרג'י;F;ovadia;a;~1830;;נחמה;;;;
mathildeo;מתילד עובדיה פרג'י;F;ovadia;a;~1830;;סולון פרג'י;;סלוניקי,פריז;נישאה לשלמה (סולון) אברהם פרג'י, 1831–1904.;
myriam;מרים עובדיה פרג'י;F;ovadia;a;~1830;;יוסף־משה מודיאנו;;סלוניקי;נישאה בערך ב־1850 למשפחת מודיאנו.;
solo;סול עובדיה פרג'י;F;ovadia;a;~1835;;מאיר מודיאנו;;סלוניקי;גם היא נישאה בערך ב־1850 למשפחת מודיאנו.;
menahemo;מנחם עובדיה פרג'י;M;ovadia;a;1838;1901;מרים מזרחי (1838–1891);חבר כי״ח;סלוניקי;הארכיון של כי״ח כותב שנפטר ב־1901. ברשימת המשפחה כתוב 1891, שהיא לפי הארכיון שנת הפטירה של אשתו.;s:aiu
luna;לונה עובדיה פרג'י;F;ovadia;a;~1840;;יצחק ספורטה;;סלוניקי,פריז;;
benvenuta;בנבנוטה עובדיה פרג'י;F;ovadia;a;~1840;;;;;;
rika;ריקה עובדיה פרג'י;F;ovadia;a;~1850;;ברוך מולכו;;;;
saraho;שרה עובדיה פרג'י;F;ovadia;a;~1850;;בוטון;;;;
solm;סול מנחם פרג'י;F;menahemo;b;~1850;;קפואנו;;;;
henrietm;אנרייט מנחם פרג'י;F;menahemo;a;1859;1885;ויטלי פרג'י;;סלוניקי,איסטנבול;אשתו הראשונה של ויטלי פרג'י, חבר הפרלמנט. הנישואים חיברו את ענף עובדיה לענף סימון. נפטרה בת 26.;s:aiu
rachelme;רחל מנחם פרג'י;F;menahemo;b;~1860;;חיים גטניו;;פריז;;
jacquesm;ז'אק מנחם פרג'י;M;menahemo;b;~1860;;;ממייסדי בית ספר לחירשים;סלוניקי,פריז;כנראה ז'אק פרג'י החירש, שהיה ב־1886 תלמיד במכון לחירשים בפריז ועזר להקים ב־1909 בית ספר לחירשים בסלוניקי. הזיהוי נשען על דברי קרובת משפחה, שלפיהם הוא אח של הסבתא רבתא שלה. אם זה נכון, הוא נולד מאוחר יותר, בערך ב־1870.;s:deaf
leasol;לאה סולון פרג'י;F;mathildeo;a;27.9.1865;;שמואל סימון;;סלוניקי,פריז;;
esthersol;אסתר סולון פרג'י;F;mathildeo;a;~1860;;;;;;
# I
moiseab;משה אברהם פרג'י;M;I;a;1810;~1880;רחל פרג'י;;סלוניקי,איסטנבול;עבר מסלוניקי לאיסטנבול.;
raphaelm;רפאל משה פרג'י;M;moiseab;a;10.7.1848;5.10.1901;מלכה פונס;רופא שיניים;איסטנבול,פריז;;
amelie;אמלי רפאל פרג'י;F;raphaelm;a;30.8.1868;10.5.1925;אלבר משה פרג'י;;איסטנבול,פריז;נישאה לרופא אלבר משה פרג'י (1861–1921).;
mauricer;מוריס רפאל פרג'י;M;raphaelm;a;6.7.1869;;אסטריאה בכר;סוחר ציוד לרופאי שיניים;סרס,איסטנבול,אתונה,פריז;בן של רופא שיניים, וכנראה אותו מוריס רפאל שפתח ב־1894 בסרס את חנות הציוד הראשונה ביוון לרופאי שיניים. ב־1911 ישבה החברה בפרה שבאיסטנבול והוציאה קטלוג בצרפתית. ב־1914 עברה לאתונה, וב־1916 התחילה לייבא את Kolynos, משחת השיניים הראשונה ביוון. החברה עדיין קיימת בשמו.;s:dent
rachelr;רחל רפאל פרג'י;F;raphaelm;a;14.4.1876;18.5.1958;אלי ז'אק פרג'י;;איסטנבול;נישאה לאלי ז'אק פרג'י מענף סימון.;
josephr;יוסף רפאל פרג'י;M;raphaelm;b;1.3.1883;1948;סוזן בורדז;איש עסקים;איסטנבול,פריז;;
henria;אנרי אלבר פרג'י;M;amelie;a;24.12.1891;12.12.1899;;;פריז;;
mathildea;מתילד אלבר פרג'י;F;amelie;a;20.1.1894;16.12.1909;;;פריז;;
paula;פול אלבר פרג'י;M;amelie;a;27.9.1902;1990;;מהנדס;;;
raphaelma;רפאל מוריס פרג'י;M;mauricer;a;1900;1948;ויקטוריה חיים;איש עסקים;;;
mireille;מיריי מוריס פרג'י;F;mauricer;a;~1900;;שאול נמיאס;;איסטנבול;;
# V
raphaelv;רפאל פרג'י;M;V;a;~1800;;;;וולוס;ידוע רק משמו של בנו.;s:mon
elia;אליה רפאל פראג'י;M;raphaelv;a;~1820;~1889;אשתו הראשונה לא ידועה, אולגה סידיס;עורך דין, נשיא כי״ח;וולוס,מונסטיר;עמד בראש סניפי כל ישראל חברים בוולוס (1864), בתסליה (1866) ובמונסטיר (1878). חתם את שמו Fraggi, אבל לפעמים כתב Faragi או Faraggi. נינו משה מצא מכתבים רבים שלו לפריז.;s:mon
josephe;יוסף אליה פראג'י;M;elia;a;~1850;;;חבר כי״ח;וולוס,מונסטיר;;
raphaelel;רפאל אליה פרג'י;M;elia;a;~1850;~1901;פלור מטלון;רופא;וולוס,סלוניקי;;
leonel;לאון אליה פרג'י;M;elia;a;~1850;;;רופא, מזכיר כי״ח בפרגמון;וולוס,איזמיר;;
isaacel;יצחק אליה פרג'י;M;elia;a;1871;1935;אסתר סררו;סוכן מכס;וולוס,מונסטיר,סלוניקי;;
moiseel;משה אליה פרג'י;M;elia;a;1876;4.1950;אסתר קובו;איש עסקים;מונסטיר,סלוניקי,חיפה;אשתו אסתר קובו, ילידת מונסטיר 1883, באה ממשפחת הרבנים של סלוניקי. היא לא למדה בבית ספר, כי לא היה שם אחד לבנות, אבל קראה וכתבה ספרדית־יהודית וידעה עוד שפות רבות. עברית למדה בארץ בעזרת נכדה.;s:covo
recoula;רקולה אליה פרג'י;F;elia;a;1878;~1960;לוי;;מונסטיר,פריז;;
vital;ויטל אליה פרג'י;M;elia;a;1880;1970;שרה קסורלה;איש עסקים;מונסטיר,חיפה;;s:mon
fortunee;פורטונה אליה פרג'י;F;elia;a;~1882;1943;יוסף אליהו;;מונסטיר,קסטוריה;נרצחה בשואה עם בעלה ועם ששת ילדיהם.;x,s:mon
davidel;דוד אליה פרג'י;M;elia;a;1883;1968;שרה אבאיו, שמחה ואנו;איש עסקים;מונסטיר,חיפה;;
elier;אלי רפאל פרג'י;M;raphaelel;a;1895;1961;;תעשיין;סלוניקי,פריז;;
henrietr;אנרייט רפאל פרג'י;F;raphaelel;a;1898;1979;אלבר קרסו;;;;
raoul;רפאל (ראול) אלי פרג'י;M;elier;b;1917;1943;;;סלוניקי;גורש ונרצח בשואה.;x
eliei;אלי יצחק פרג'י;M;isaacel;a;1901;1965;אמה קאווין;איש עסקים;איסטנבול,ירושלים;;
rebeccai;רבקה יצחק פרג'י;F;isaacel;a;1906;1943;אנרי מבורך;;סלוניקי;גורשה ונרצחה בשואה.;x
racheli;רחל יצחק פרג'י;F;isaacel;a;10.4.1910;;רנה דה בוטון, לוסיין רוסיניולי;;סלוניקי;;
eliem;אלי משה פרג'י;M;moiseel;a;31.8.1901;3.1974;אולגה פרג'י;איש עסקים;מונסטיר,סלוניקי,חיפה;נישא במאי 1931 לבת דודו אולגה.;
pepo;פייר (יוסף, פפו) פרג'י;M;moiseel;a;15.5.1904;1987;מרסל מישל;רופא;מונסטיר,לה בשלרי;;
jacquesmo;ז'אק משה פרג'י;M;moiseel;a;21.2.1911;1982;;כימאי;מונסטיר,בורדו;;
albertm;אלבר משה פרג'י;M;moiseel;b;12.8.1912;;מיריי ז'נו;איש עסקים;מונסטיר,אנסי;;
moshe;משה אלי פרג'י;M;eliem;a;23.5.1932;;נעמי גוברשיוב;כימאי וחוקר המשפחה;חיפה,עומר;כימאי מעומר, שאסף במשך שנים את תולדות כל ענפי המשפחה. רוב מה שיש בעץ הזה ידוע בזכותו. פרויקט ה־DNA של המשפחה מוקדש לזכרו.;s:dna
eliev;אלי ויטל פרג'י;M;vital;a;1913;1980;ויקטוריה;קבלן;מונסטיר,חיפה;;
isaacv;יצחק ויטל פרג'י;M;vital;a;;;;;מונסטיר;;s:mon
leonv;לאון ויטל פרג'י;M;vital;a;;1943;;;מונסטיר;נרצח בשואה.;x
rafaelv;רפאל ויטל פרג'י;M;vital;a;;;;;מונסטיר;;s:mon
olga;אולגה דוד פרג'י;F;davidel;a;28.5.1913;3.7.1985;אלי משה פרג'י;;סרס,חיפה;;
elied;אלי דוד פרג'י;M;davidel;a;12.1920;1980;יהודית (איטה) אנוצ'י;איש עסקים;חיפה;;
# T
raphaelt;רפאל פרג'י;M;T;a;~1800;;;;טריקלה;משה פרג'י שיער שהוא והרפאל מוולוס הם אותו אדם. אם זה נכון, שני הענפים הם אחד.;s:blog
davidt;דוד רפאל פרג'י;M;raphaelt;a;~1830;;שמחה אלבלנסי;;טריקלה;;
netanel;נתנאל דוד פרג'י;M;davidt;a;~1860;;;;טריקלה;;
raphaeld;רפאל דוד פרג'י;M;davidt;a;~1860;;;;טריקלה;;
vidat;וידה דוד פרג'י;F;davidt;a;~1870;;;;טריקלה;;
ovadiat;עובדיה דוד פרג'י;M;davidt;a;1873;1954;רוזה רפאל;סוחר טבק;טריקלה,ירושלים,אסונסיון,בואנוס איירס;עבר מטריקלה לירושלים, ומשם לפרגוואי ולארגנטינה.;
davido;דוד עובדיה פרג'י;M;ovadiat;a;1899;1974;מריה באהיה;רואה חשבון;ירושלים,אסונסיון,בואנוס איירס;;
vidao;וידה עובדיה פרג'י;F;ovadiat;a;1906;1985;נטליו שופס;תופרת;ירושלים,אסונסיון,בואנוס איירס;;
rachelo;רחל עובדיה פרג'י;F;ovadiat;a;1912;1946;בנימין וקסמן;תופרת;ירושלים,אסונסיון,בואנוס איירס;;
simhao;שמחה (אלגרה) עובדיה פרג'י;F;ovadiat;a;1913;1994;חוסה נסים;תופרת;ירושלים,אסונסיון,בואנוס איירס;;
raphaelo;רפאל עובדיה פרג'י;M;ovadiat;a;1920;;רג'ינה מנחם;מהנדס מכונות וחשמל;אסונסיון,בואנוס איירס,תל אביב;מסר עם אשתו לעורכי הרשימה את תולדות הענף הזה.;
# R
rahamim;רחמים פרג'י;M;R;a;~1850;;אסתר אלבה;;מונסטיר;;
palomba;פלומבה רחמים פרג'י;F;rahamim;a;~1876;;משה לוי;;מונסטיר,סנטיאגו;;
moiser;משה רחמים פרג'י;M;rahamim;a;~1881;1943;מזלטוב מסות;;מונסטיר,סקופיה;גורש ונרצח בשואה.;x
albertr;אלברטו משה פרג'י;M;moiser;b;1910;;מימי קמחי;;מונסטיר,סקופיה,סנטיאגו;ברח מסקופיה עם אשתו ב־10 במרץ 1943, יום לפני המעצרים. הם שרדו באלבניה בזהות בדויה, והגיעו לצ'ילה בזכות דודתו פלומבה.;s:bart
ovadiar;עובדיה רחמים פרג'י;M;rahamim;a;~1894;;;;מונסטיר,פלורינה,ניו יורק;;
davidr;דוד רחמים פרג'י;M;rahamim;a;~1896;;;;מונסטיר,פלורינה,ניו יורק;;
annar;אנה רחמים פרג'י;F;rahamim;a;1903;;יצחק מאלל;;מונסטיר,ניו יורק;;
sarahr;שרה רחמים פרג'י;F;rahamim;a;1905;;ראלף יושואה;;מונסטיר,ניו יורק;;
benzion;בן ציון לוי;M;palomba;a;;1943;;;מונסטיר;נרצח בשואה.;x
isaacl;יצחק לוי;M;palomba;a;;11.6.1978;;;סנטיאגו;;
henryl;הנרי לוי;M;palomba;a;;28.3.1982;;;סנטיאגו;;
henrim;אנרי משה פרג'י;M;moiser;c;1910;1943;רחל;כורך ספרים;סקופיה;גורש ונרצח בשואה. ברשימת המגורשים רשום בסקופיה באותה כתובת עם ז'אק, אסתר, רבקה וויטל.;x
jacquess;ז'אק משה פרג'י;M;moiser;c;1916;1943;ריטה;חייט;סקופיה;גורש ונרצח בשואה.;x
esthers;אסתר משה פרג'י;F;moiser;c;1927;1943;;;סקופיה;גורשה ונרצחה בשואה, בת שש עשרה.;x
vitals;ויטל משה פרג'י;M;moiser;c;1929;1943;;;סקופיה;גורש ונרצח בשואה, בן ארבע עשרה.;x
rebeccas;רבקה משה פרג'י;F;moiser;c;;1943;;;סקופיה;גורשה ונרצחה בשואה.;x
# W
matatia;מתתיה פראג'י;M;W;a;;;שרה;;וולוס;;
shalom;שלום מתתיה פראג'י;M;matatia;a;1856;;לוצ'יה מואיסי;בנקאי;וולוס;;
donato;דונטו שלום פראג'י;M;shalom;a;1883;1985;;;וולוס,ארצות הברית;;
abrahams;אברהם שלום פראג'י;M;shalom;a;1889;;;;וולוס,ארצות הברית;;
rebeccash;רבקה שלום פראג'י;F;shalom;a;1891;;;;וולוס,ארצות הברית;;
leons;לאון שלום פראג'י;M;shalom;a;1895;;;;וולוס,ארצות הברית;;
arago;אראגו שלום פרג'י;M;shalom;a;1897;;;;וולוס;;
# -
davidmo;דוד משה פרג'י;M;-;a;8.3.1886;1943;לילי;סוחר;מונסטיר;גורש ונרצח בשואה עם אשתו וילדיו.;x
isaacd;יצחק דוד פרג'י;M;davidmo;b;24.1.1924;1943;;תלמיד;מונסטיר;גורש ונרצח בשואה.;x
reculad;רקולה דוד פרג'י;F;davidmo;b;18.5.1925;1943;;תלמידה;מונסטיר;גורשה ונרצחה בשואה.;x
moised;משה דוד פרג'י;M;davidmo;b;18.4.1931;1943;;תלמיד;מונסטיר;גורש ונרצח בשואה.;x
abrahamis;אברהם יצחק פרג'י;M;-;a;1878;1943;רוזה;סוחר;מונסטיר;גורש ונרצח בשואה.;x
moiseabr;משה אברהם פרג'י;M;abrahamis;b;1918;1943;;תלמיד;מונסטיר;גורש ונרצח בשואה.;x
jeanna;ז'אנה אברהם פרג'י;F;abrahamis;b;1927;1943;;;מונסטיר;גורשה ונרצחה בשואה.;x
salomona;שלמה אברהם פרג'י;M;abrahamis;b;1929;1943;;;מונסטיר;גורש ונרצח בשואה.;x
estherab;אסתר אברהם פרג'י;F;-;a;28.8.1929;1943;;תלמידה;מונסטיר;גורשה ונרצחה בשואה.;x
estherdav;אסתר דוד פרג'י;F;-;a;1923;1943;;;מונסטיר;גורשה ונרצחה בשואה.;x
eliemord;אלי מרדכי פרג'י;M;-;a;1910;1943;;סוחר;מונסטיר;גורש ונרצח בשואה.;x
rachelmord;רחל מרדכי פרג'י;F;-;a;1883;1943;;;מונסטיר;גורשה ונרצחה בשואה.;x
jacobis;יעקב יצחק פרג'י;M;-;a;1895;1943;שרה;חייט;מונסטיר;גורש ונרצח בשואה.;x
menahemja;מנחם יעקב פרג'י;M;jacobis;b;1938;1943;;;מונסטיר;גורש ונרצח בשואה, בן חמש.;x
raphaelmo;רפאל משה פרג'י;M;-;a;1900;1943;מרים;;מונסטיר;גורש ונרצח בשואה.;x
sarahsam;שרה שמואל פרג'י;F;-;a;;1943;;;;נרצחה בשואה. שמה נמסר במכתב של קרוב משפחה.;x
ashertz;אשר צדוק פראג'י;M;-;a;1889;1944;;;וולוס;נרצח בשואה.;x
leila;לילה אשר פרג'י;F;ashertz;b;1922;1944;;;וולוס;נרצחה בשואה.;x
tzadok;צדוק אלי פראג'י;M;-;a;1912;1944;;;וולוס;נרצח בשואה.;x
elietz;אלי צדוק פראג'י;M;tzadok;b;1942;1944;;;וולוס;נרצח בשואה, בן שנתיים.;x
moisel;משה לאון פרג'י;M;-;a;1906;1944;;;וולוס;נרצח בשואה.;x
josephab;יוסף אברהם פרג'י;M;-;a;1860;1943;לאה דוד פרג'י;סוחר טבק, נשיא כבוד של קהילת סרס;סרס,דראמה;סגן נשיא חברת הטבק האוסטרו־יוונית. אחרי המלחמות נתן עבודה לפליטים ולפועלי טבק מובטלים, ואוכלוסיית הקהילה הוכפלה. כיסה את הגירעונות של בית הספר ובנה את בית הכנסת בית יוסף, שנחנך ב־4 ביוני 1933. במחסן שלו בדראמה כלאו ב־1943 את יהודי העיר לפני הגירוש.;s:covm ritz lion dra serr
josepht;יוסף פרג'י;M;-;a;1868;17.12.1923;ארנסטה קייס;;סרס,טרייסטה;;
eliemo;אלי משה פרג'י;M;-;a;1880;8.1964;רוזה אברביה;עורך דין;סרס,ירושלים;;
gracia;גרסיה אברהם פרג'י;F;-;a;1821;1905;יצחק פרנסס;;סלוניקי,פריז;;
clara;קלרה חיים פרג'י;F;-;a;~1850;;יעקב נחמיאס;מורה;סלוניקי,תוניס;;
albertmo;אלבר משה פרג'י;M;-;a;29.11.1861;19.8.1921;אמלי רפאל פרג'י;רופא;איסטנבול,פריז;;
adela;אדלה פרג'י;F;-;a;;;;פרטיזנית;מונסטיר;בלילה שלפני הגירוש במרץ 1943 התחבאה עם שתי חברות בבית מלאכה של עגלון בשוק. אחר כך הצטרפה לפרטיזנים בכינוי קאטה. אחרי המלחמה עלתה לארץ.;s:yad cen
marcus;מרקוס פרג'י;M;-;a;;;;שחקן תיאטרון;וולוס;;
asherr;אשר רפאל פרג'י;M;-;a;;;;מוזיקאי;וולוס,וינה;;
henrir;אנרי רפאל פרג'י;M;-;a;~1820;1889;;;פריז;ברשימה מצוין שהיה לגיונר בצרפת.;`;
// English forms of everything in data.js. Names follow the spelling of the family list where it gives one.
const EN = {};
EN.w = Object.fromEntries(`סימון Simon|פרג'י Faraggi|פראג'י Fraggi|מנחם Menahem|יוסף Joseph|יוספאצ'י Yossephatchi|רחל Rachel|אלי Elie|ריינה Reyna|יצחק Isaac|חיים Haim|משה Moise|מושונאצ'י Mouchonatchi|ג'מילה Djemila|סונחולה Sunhula|דוד David|אסתרינה Esterina|אשכנזי Ashkenazi|שמואל Samuel|אברהם Abraham|לאה Lea|מזלטוב Mazaltov|יעקב Jacob|אבאיו Abayo|אלווירה Elvira|מיכאל Michael|מוריס Maurice|כרמלה Carmela|צוקרמן Zuckerman|נלי Nelly|ניסים Nissim|קריספין Crispin|ספי Sefi|יותם Yotam|סול Sol|סבתאי Sabetay|בלה Bella|אנג'ל Angel|מרגריט Marguerite|אלבר Albert|כרמונה Carmona|אנרי Henri|ויטלי Vitali|אנרייט Henriette|אידה Ida|אברמוביץ' Abramovitch|נחמה Nehama|מלאח Mallah|ריקטה Riketa|צ'ניו Tchenio|ויקטוריה Victoria|מתילד Mathilde|ארנסט Ernest|פורטונה Fortunée|רנה René|אדית Edith|פפו Peppo|מרסל Marcel|ארמן Armand|מישל Michel|רג'ין Régine|ז'אק Jacques|אלפרד Alfred|יום Yom|טוב Tov|פרנסס Frances|לוסיין Lucien|נחמיאס Nahmias|רוז'ה Roger|רפאל Raphael|אירן Irène|דלקס Delex|רבקה Rebecca|אליה Elia|מטלון Matalon|לאון Leon|ששון Sasson|ויקטור Victor|אלדה Elda|סאלח Saleh|גורדג'י Gourdji|עובדיה Ovadia|סולון Solon|מרים Myriam|יוסף־משה Joseph-Moise|מודיאנו Modiano|מאיר Meir|מזרחי Misrahi|לונה Luna|ספורטה Saporta|בנבנוטה Benvenuta|ריקה Rica|ברוך Barouh|מולכו Molho|שרה Sarah|בוטון Botton|קפואנו Capouano|גטניו Gategno|אסתר Esther|מלכה Malka|פונס Fones|אמלי Amélie|אסטריאה Estrea|בכר Behar|סוזן Suzanne|בורדז Bordes|פול Paul|מיריי Mireille|שאול Saul|נמיאס Namias|אולגה Olga|סידיס Sidis|פלור Flor|סררו Serrero|קובו Covo|רקולה Recoula|לוי Levy|ויטל Vital|קסורלה Cassorla|אליהו Eliahou|שמחה Simha|ואנו Vano|קרסו Carasso|ראול Raoul|אמה Emma|קאווין Cavin|מבורך Mevorah|דה de|רוסיניולי Rossignoli|פייר Pierre|ז'נו Jeannot|נעמי Naomi|גוברשיוב Gubershiov|יהודית Judith|איטה Ita|אנוצ'י Anuchi|אלבלנסי Albelansi|נתנאל Netanel|וידה Vida|רוזה Rosa|מריה Maria|באהיה Bahia|נטליו Natalio|שופס Schops|בנימין Benjamin|וקסמן Waxman|אלגרה Allegra|חוסה José|נסים Nissim|רג'ינה Regina|רחמים Rahamim|אלבה Alba|פלומבה Palomba|מסות Massot|אנה Anna|מאלל Mallel|ראלף Ralph|יושואה Yoshua|בן Ben|ציון Zion|הנרי Henry|ריטה Rita|מתתיה Matatia|שלום Shalom|לוצ'יה Lucia|מואיסי Moissi|דונטו Donato|אראגו Arago|לילי Lily|ז'אנה Jeanna|שלמה Salomon|מרדכי Mordehai|אשר Asher|צדוק Tzadok|לילה Leila|ארנסטה Ernesta|קייס Kais|אברביה Abravaya|גרסיה Gracia|קלרה Clara|אדלה Adela|מרקוס Marcus|פרנסואז Françoise|ז'ירו Giroud|ליאה Léa|פראנס France|אלברטו Alberto|מימי Mimi|קמחי Kamhi`.split('|').map(s => { const i = s.indexOf(' '); return [s.slice(0, i), s.slice(i + 1)]; }));
EN.spouse = { 'אשתו הראשונה לא ידועה, אולגה סידיס': 'First wife unknown, then Olga Sidis' };
EN.occ = Object.fromEntries(`מתורגמן (דרגומן) בקונסוליה הצרפתית=Interpreter (dragoman) at the French consulate|נדבן=Philanthropist|חבר כי״ח=Member of the Alliance Israélite|סוחר טבק, קונסול אוסטרו־הונגריה, נשיא כי״ח בסרס=Tobacco merchant, consul of Austria-Hungary, president of the Alliance in Serres|סגן נשיא חברת הטבק האוסטרו־יוונית=Vice president of the Austro-Hellenic Tobacco Company|עורך דין וציר בפרלמנט העות'מאני=Lawyer and member of the Ottoman parliament|תעשיית הטבק=Tobacco industry|אגרונום=Agronomist|מהנדס=Engineer|עורך דין=Lawyer|מתרגם באו״ם=Translator at the United Nations|רופא=Physician|פיזיקאית גרעין=Nuclear physicist|גזבר כי״ח בסרס=Treasurer of the Alliance in Serres|רופא שיניים=Dentist|אדריכל=Architect|מתרגם=Translator|רופא ופרופסור באוניברסיטת איסטנבול=Physician, professor at Istanbul University|סוחר ציוד לרופאי שיניים=Dental supplies merchant|איש עסקים=Businessman|עורך דין, נשיא כי״ח=Lawyer, president of the Alliance|רופא, מזכיר כי״ח בפרגמון=Physician, secretary of the Alliance in Bergama|סוכן מכס=Customs agent|תעשיין=Industrialist|כימאי=Chemist|כימאי וחוקר המשפחה=Chemist and historian of the family|קבלן=Contractor|סוחר טבק=Tobacco merchant|רואה חשבון=Accountant|תופרת=Dressmaker|מהנדס מכונות וחשמל=Mechanical and electrical engineer|כורך ספרים=Bookbinder|חייט=Tailor|בנקאי=Banker|סוחר=Merchant|תלמיד=Schoolboy|תלמידה=Schoolgirl|סוחר טבק, נשיא כבוד של קהילת סרס=Tobacco merchant, honorary president of the Serres community|מורה=Teacher|פרטיזנית=Partisan|שחקן תיאטרון=Theatre actor|מוזיקאי=Musician|עיתונאית, מזכירת מדינה בממשלת צרפת=Journalist, secretary of state in the French government|ממייסדי בית ספר לחירשים=Co-founder of a school for the deaf`.split('|').map(s => s.split('=')));
EN.pl = Object.fromEntries(`סלוניקי=Salonica|סרס=Serres|קומוטיני=Komotini|סופיה=Sofia|חיפה=Haifa|תל אביב=Tel Aviv|אבן יהודה=Even Yehuda|וינה=Vienna|בוסטון=Boston|איסטנבול=Istanbul|אלג'יריה=Algeria|פריז=Paris|ניו יורק=New York|מדריד=Madrid|אתונה=Athens|וולוס=Volos|מונסטיר=Monastir|איזמיר=Izmir|קסטוריה=Kastoria|ירושלים=Jerusalem|לה בשלרי=La Bachellerie|בורדו=Bordeaux|אנסי=Annecy|עומר=Omer|טריקלה=Trikala|אסונסיון=Asunción|בואנוס איירס=Buenos Aires|סנטיאגו=Santiago|סקופיה=Skopje|פלורינה=Florina|ארצות הברית=United States|דראמה=Drama|טרייסטה=Trieste|תוניס=Tunis|קילקיס=Kilkis|קאוולה=Kavala|פזארו=Pesaro|קיימברידג'=Cambridge|סיציליה=Sicily|טרואל=Teruel|זכרון יעקב=Zikhron Ya’akov`.split('|').map(s => s.split('=')));
EN.branch = { S: ['Serres', 'Simon branch: Salonica and Serres'], O: ['Salonica', 'Ovadia branch: Salonica and Paris'], I: ['Istanbul', 'Moise Abraham branch: Istanbul and Paris'], V: ['Monastir', 'Raphael branch: Volos, Monastir and Haifa'], T: ['Trikala', 'Trikala branch: Jerusalem, Asunción and Buenos Aires'], R: ['Monastir II', 'Rahamim branch: Monastir, New York and Santiago'], W: ['Volos', 'Matatia branch: Volos and the United States'] };
EN.by = { tid: 'David Tidhar, Encyclopedia of the Founders and Builders of Israel, vol. 1, 1947, pp. 487–488 (in Hebrew)', rish: 'Beit Rishonim museum, Even Yehuda (in Hebrew)', bart: 'Descendants of Macedonian Jews in Israel, 2019 (in Hebrew)', list: 'Moshe Elie Faraggi and Anne-Marie Rychner-Faraggi', guide: 'Moshe Elie Faraggi', blog: 'Moshe Elie Faraggi, 2009', mon: 'Cassorla website, 2002', covo: 'Moshe Faraggi', serr: 'Encyclopedia.com', hen: 'Wikipedia', vit: 'Cyclowiki, after Brockhaus and Efron (in Russian)', ehri: 'State Archives in Kavala, through EHRI', cgj: 'Anne-Marie Rychner-Faraggi, Revue du CGJ 139, 2019', dna: 'Felice Bedford, DNA project' };
EN.src = { tid: 'Lipman Yehoshua Zuckerman (Eisenberg)', rish: 'Families of Even Yehuda: Zuckerman', bart: 'Ita Bartov, the story of my life', list: 'The Faraggi families of the Balkans, list', guide: 'The Faraggi family and their descendants in the Balkans', mon: 'Elie Rafael Fraggi of Monastir', covo: 'The Covo family of Salonica', vit: 'Vitali Faraggi', ehri: 'Papers of the tobacco merchant David Faraggi, ABE 631' };
EN.note = {
  simon: 'In 1778 he worked as an interpreter at the French consulate in Salonica. Consular papers from 1780 call him Simon Farach, meaning Farache, one of the clues to an older form of the family name.',
  joseph1: 'The first in this line recorded in Serres, where people called him Yossephatchi. According to Mercado Covo’s history of the community, every Sunday morning he lent money to poor fathers without interest. They paid it back on Friday afternoon and borrowed it again on Sunday. It let him help without humiliating anyone.',
  haimj: 'Appears in the Alliance Israélite bulletin of 1866.',
  moisej: 'Head of the Alliance Israélite in Serres. His name appears in its bulletin from 1865. Mercado Covo counts him among the leading figures of the community and says he was consul of Austria-Hungary.',
  david1: 'Appears in the Alliance bulletin of 1882. His birth year is an estimate by the editors of the list, who warn that such estimates can be far off.',
  reynad: 'Murdered in the Holocaust with her husband.',
  lead: 'Around 1890 she married Joseph Abraham Faraggi (1860–1943), the tobacco merchant who gave work to much of the Serres community.',
  mazald: 'Murdered in the Holocaust with her husband, who was born around 1880.',
  joseph2: 'Born in Serres, later lived in Bulgaria. His son was born in 1918 in Komotini, then under Bulgarian rule, and his daughter in 1923 in Sofia.',
  maurice1: 'Born in Komotini, in Thrace, and later moved to Israel. His children were born in Haifa. His wife Carmela grew up in Even Yehuda, the granddaughter of a farmer from Zikhron Ya’akov.',
  nelly: 'What we know about this branch reached the editors of the list from a relative of her husband.',
  davidj2: 'He survived the war, and in 1948 was living in Athens. In 1950 he applied, through the tobacco company’s offices, about the property of a relative who had been murdered. When he died in Vienna the company’s board gave a million drachmas to the charities of the Salonica community in memory of its vice president. Before the war he built tobacco warehouses and leased them to the company. One still stands in Kilkis and is now an arts venue. The papers in the Kavala archive may be his too.',
  margj: 'The widow of Albert Carmona, she married Henri Michel, born in Drama, in Athens on 29 December 1946. The marriage record names her parents, Joseph and Lea Faraggi, and her birthplace, Serres. Community papers give 1904 as her year of birth.',
  vitali: 'Took part in the Young Turk movement and was elected to parliament for Istanbul in 1908 and again in 1912. In the 1908 election his name was on the lists of both rival parties. He chaired the budget committee and was legal adviser to the tobacco monopoly. Buried in the Italian Jewish cemetery in Şişli. The family list gives 1 May as his birthday, probably by the Julian calendar.',
  rachelmo: 'Vitali’s sister. She married Nehama Mallah of Salonica and raised their children in a villa on Queen Olga Avenue. Her son Joseph (Peppo) Mallah was a member of the Greek parliament. The Amar family website gives a later date of death, 18 February 1942.',
  isaacm2: 'In 1927 an Isaac Moise Faraggi signed an agreement with a Christian partner in Serres. He received half of a plot in the Arabatzi quarter, and together they would build and run a tobacco warehouse on it.',
  henriv: 'Studied agronomy at Grignon in France and worked in the tobacco trade in Salonica. In 1906 he married his cousin Mathilde Mallah. He died in Algiers.',
  edith: 'Married her cousin Peppo Mallah, a member of the Greek parliament from Salonica.',
  marcel: 'The boy in the photographs of 1915. He grew up to be a translator and reviser at the United Nations.',
  armand: 'His daughter Anne-Marie Rychner-Faraggi wrote about the family’s road from Salonica to Paris through its three passports: Ottoman, Greek and French.',
  henriette: 'Worked with Irène Joliot-Curie at the Radium Institute. In 1971 she became the first woman to head the French Physical Society, and in 1972 head of nuclear physics at Saclay. In January 2026 her name was on the list of 72 women scientists proposed for the Eiffel Tower.',
  regine: 'Around 1867 she married Jacques Isaac Faraggi, a relative.',
  raphaele: 'An architect in Paris. Deported and murdered in the Holocaust.',
  ovadia: 'Married around 1830.', mathildeo: 'Married Salomon (Solon) Abraham Faraggi, 1831–1904.', myriam: 'Married into the Modiano family around 1850.', solo: 'She too married into the Modiano family around 1850.',
  menahemo: 'The Alliance archive says he died in 1901. The family list says 1891, which according to the archive is the year his wife died.',
  henrietm: 'First wife of Vitali Faraggi, the member of parliament. Their marriage joined the Ovadia branch to the Simon branch. She died at 26.',
  moiseab: 'Moved from Salonica to Istanbul.', rachelr: 'Married Elie Jacques Faraggi of the Simon branch.', amelie: 'Married the physician Albert Moise Faraggi (1861–1921).',
  mauricer: 'A dentist’s son, and probably the Maurice Raphael who in 1894 opened the first dental supply shop in Greece, in Serres. By 1911 the firm was in Pera, Istanbul, with a printed catalogue in French. In 1914 it moved to Athens, and in 1916 began importing Kolynos, the first toothpaste sold in Greece. The company still carries his name.',
  raphaelv: 'Known only through his son’s name.', elia: 'Headed the Alliance Israélite in Volos (1864), Thessaly (1866) and Monastir (1878). He signed Fraggi, but sometimes wrote Faragi or Faraggi. His great-grandson Moshe found many of his letters to Paris.',
  moiseel: 'His wife, Esther Covo, born in Monastir in 1883, came from the family of Salonica’s rabbis. She never went to school, because there was none for girls, yet she read and wrote Ladino and knew several other languages. She learned Hebrew in Israel with the help of her grandson.',
  fortunee: 'Murdered in the Holocaust with her husband and their six children.', raoul: 'Deported and murdered in the Holocaust.', rebeccai: 'Deported and murdered in the Holocaust.', eliem: 'In May 1931 he married his cousin Olga.',
  moshe: 'A chemist from Omer who spent years collecting the history of every branch of the family. Most of what this tree knows, it knows thanks to him. The family DNA project is dedicated to his memory.',
  leonv: 'Murdered in the Holocaust.', raphaelt: 'Moshe Faraggi suspected that he and Raphael of Volos were the same man. If so, the two branches are one.', ovadiat: 'Moved from Trikala to Jerusalem, and from there to Paraguay and Argentina.', raphaelo: 'With his wife, he gave the editors of the list the history of this branch.',
  moiser: 'Deported and murdered in the Holocaust.', benzion: 'Murdered in the Holocaust.', henrim: 'Deported and murdered in the Holocaust. The deportation list has him in Skopje, at the same address as Jacques, Esther, Rebecca and Vital.', jacquess: 'Deported and murdered in the Holocaust.', esthers: 'Deported and murdered in the Holocaust at sixteen.', vitals: 'Deported and murdered in the Holocaust at fourteen.', rebeccas: 'Deported and murdered in the Holocaust.',
  davidmo: 'Deported and murdered in the Holocaust with his wife and children.', menahemja: 'Deported and murdered in the Holocaust at five.', sarahsam: 'Murdered in the Holocaust. A relative gave her name in a letter.', ashertz: 'Murdered in the Holocaust.', leila: 'Murdered in the Holocaust.', tzadok: 'Murdered in the Holocaust.', elietz: 'Murdered in the Holocaust at two.', moisel: 'Murdered in the Holocaust.',
  josephab: 'Vice president of the Austro-Hellenic Tobacco Company. After the wars he gave work to refugees and unemployed tobacco workers, and the community doubled in size. He covered the school’s deficits and built the Bet Yosef synagogue, dedicated on 4 June 1933. In 1943 the Jews of Drama were locked in his warehouse there before their deportation.',
  adela: 'On the night before the deportation of March 1943 she hid with two friends in a cartwright’s workshop in the market. She then joined the partisans under the name Kata. After the war she left for Israel.',
  elda: 'Mother of the journalist Françoise Giroud. In Paris in 1908 she became engaged to Salih Gourdji, one of the Young Turks, who later founded the Ottoman Telegraph Agency. The register of Lausanne gives a different date of birth, 17 September 1882. In 1942 a French priest gave her a false baptism certificate, which hid that she was Jewish.',
  giroud: 'Elda’s daughter. Born in Lausanne, she co-founded the weekly L’Express and in 1974 became France’s first secretary of state for women.',
  jacquesm: 'Probably the deaf Jacques Faraggi who was a pupil at the Paris Institution for the Deaf in 1886 and helped found a school for the deaf in Salonica in 1909. The identification rests on a relative who called him her great-grandmother’s brother. If it is right, he was born later, around 1870.',
  albertr: 'He fled Skopje with his wife on 10 March 1943, a day before the arrests. They survived in Albania under false names, and reached Chile thanks to his aunt Palomba.',
  henrir: 'The list notes that he was a légionnaire in France.'
};
for (const k of ['isaacd', 'reculad', 'moised', 'abrahamis', 'moiseabr', 'jeanna', 'salomona', 'estherab', 'estherdav', 'eliemord', 'rachelmord', 'jacobis', 'raphaelmo']) EN.note[k] = 'Deported and murdered in the Holocaust.';

// The told part of the site. Every text is a pair: [Hebrew, English].
const LINE = ['simon', 'menahem1', 'joseph1', 'david1', 'joseph2', 'maurice1', 'sefi', 'yotam'];
const LIFE = {
  simon: ['ב־1778 הוא מתרגם בקונסוליה הצרפתית בסלוניקי, עיר נמל עות׳מאנית שרוב תושביה יהודים.', 'In 1778 he is translating at the French consulate in Salonica, an Ottoman port where most people are Jewish.'],
  menahem1: ['ממנו נשאר רק השם. ילדיו רשומים עם "מנחם" ליד שמם.', 'Only his name is left. His children are listed with "Menahem" beside their own.'],
  joseph1: ['בסרס קוראים לו יוספאצ׳י. כל יום ראשון הוא מלווה כסף לעניים בלי ריבית, ובשקט.', 'In Serres they call him Yossephatchi. Every Sunday he lends money to the poor, without interest and without a word.'],
  david1: ['חבר בכל ישראל חברים ב־1882. אחיו משה הוא קונסול אוסטרו־הונגריה.', 'A member of the Alliance Israélite in 1882. His brother Moise is consul of Austria-Hungary.'],
  joseph2: ['בן 25 כשסרס נשרפת. חמש שנים אחר כך הבן שלו נולד בקומוטיני, ובתו נולדת בסופיה.', 'He is 25 when Serres burns. Five years later his son is born in Komotini, and then his daughter in Sofia.'],
  maurice1: ['נולד בתראקיה בשנת הסיום של מלחמת העולם הראשונה, והקים משפחה בחיפה.', 'Born in Thrace in the last year of the First World War. He raised his family in Haifa.'],
  sefi: ['הבן של מוריס והאבא של יותם.', 'Maurice’s son and Yotam’s father.'],
  yotam: ['הדור השמיני. האתר הזה שלו.', 'The eighth generation. He made this site.']
};
const SURE = {
  simon: ['מתועד', 'On record'], menahem1: ['מתועד: ברשימה יש סימון אחד בלבד', 'On record: the list has only one Simon'], joseph1: ['סביר: שם האב, המקום והדור מתאימים', 'Likely: father’s name, place and generation all fit'],
  david1: ['משוער: יוסף מנחם הוא היחיד בסרס שמתאים', 'Inferred: Joseph Menahem is the only fit in Serres'], joseph2: ['סביר: המקום והשם מתאימים, הבן קרוי על שם הסב', 'Likely: place and naming fit, the son carries his grandfather’s name'],
  maurice1: ['מתועד ברשימה וידוע במשפחה', 'On record, and known in the family'], sefi: ['ידוע במשפחה', 'Known in the family'], yotam: ['ידוע במשפחה', 'Known in the family']
};

// Portraits: Digital library of the Alliance Israélite Universelle, Fonds Isacco, CC BY-NC-SA 4.0. f = face centre x, y and radius, as parts of the picture.
const PHOTOS = [
  { id: '22088b', y: 1880, who: ['henrietm'], item: 25629, cote: 'AIUPHOT22088', by: 'Basile Kargopoulo', p: 'איסטנבול', t: ['אנרייט, אשתו הראשונה של ויטלי', 'Henriette, Vitali’s first wife'], x: ['צולמה באיסטנבול אצל בזיל קרגופולו, שהציג את עצמו על גב התמונה כצלם של הסולטן. חמש שנים אחר כך נפטרה, בת 26.', 'Taken in Istanbul by Basile Kargopoulo, whose card introduces him as photographer to the Sultan. She died five years later, at 26.'] },
  { id: '22078', y: 1881, c: 1, who: ['rachelmo'], item: 25517, cote: 'AIUPHOT22078', by: 'Margaritis & Constantin', p: 'אתונה', t: ['נחמה מלאח, בעלה של רחל', 'Nehama Mallah, Rachel’s husband'], x: ['סוחר מסלוניקי, 1850 עד 1913.', 'Of Salonica, 1850 to 1913.'] },
  { id: '22079', y: 1882, who: ['rachelmo'], item: 25521, cote: 'AIUPHOT22079', by: 'Paul Zepdji', p: 'סלוניקי', t: ['רחל פרג׳י בת 22', 'Rachel Faraggi at 22'], x: ['נולדה בסרס, אחותו של ויטלי. מישהו במשפחה כתב בשולי התמונה בצרפתית: סבתא מלאח, בת 22.', 'Born in Serres, Vitali’s sister. Someone in the family wrote on the edge, in French: grandmother Mallah, at 22.'] },
  { id: '22087b', y: 1891, c: 1, who: ['menahemo'], item: 25614, cote: 'AIUPHOT22087', by: 'Paul Zepdji', p: 'סלוניקי', t: ['כנראה מרים, אשתו של מנחם', 'Probably Myriam, Menahem’s wife'], x: ['בארכיון יש סימן שאלה ליד שמה. בכתב יד על התמונה: סבתא פרג׳י.', 'The archive puts a question mark after her name. The handwriting says: grandmother Faraggi.'] },
  { id: '22086b', y: 1898, who: ['menahemo'], item: 25600, cote: 'AIUPHOT22086', by: 'Paul Zepdji', p: 'סלוניקי', t: ['מנחם עובדיה פרג׳י', 'Menahem Ovadia Faraggi'], x: ['אבא של אנרייט, בתרבוש, שלוש שנים לפני מותו.', 'Henriette’s father, in a fez, three years before his death.'] },
  { id: '22089b', y: 1900, who: ['vitali'], item: 25641, cote: 'AIUPHOT22089', by: 'Abdullah Frères', p: 'איסטנבול', t: ['ויטלי פרג׳י, עורך דין מסרס', 'Vitali Faraggi, a lawyer from Serres'], x: ['שמונה שנים אחר כך ייבחר לפרלמנט העות׳מאני. צולם אצל האחים עבדאללה, הסטודיו המפורסם של איסטנבול.', 'Eight years later he was elected to the Ottoman parliament. Taken by Abdullah Frères, the best-known studio in Istanbul.'] },
  { id: '22089a', y: 1900, who: ['vitali'], item: 25637, cote: 'AIUPHOT22089', by: 'Abdullah Frères', p: 'איסטנבול', t: ['הגב של התמונה של ויטלי', 'The back of Vitali’s portrait'], x: ['שם הסטודיו, רחוב הצלמים בפרה, והקדשה בכתב יד מ־1900.', 'The studio’s ornate imprint from Pera, and a handwritten dedication dated 1900.'] },
  { id: '22090b', y: 1900, who: ['henriv'], item: 25657, cote: 'AIUPHOT22090', by: 'Abdullah Frères', p: 'איסטנבול', t: ['יוסף אנרי, הבן של ויטלי', 'Joseph Henri, Vitali’s son'], x: ['בן 22. הוא למד אגרונומיה בצרפת ועבד בענף הטבק.', 'At 22. He studied agronomy in France and went into tobacco.'] },
  { id: '22085b', y: 1905, who: ['henriv'], item: 25582, cote: 'AIUPHOT22085', by: 'Albert Baubin', p: 'סלוניקי', t: ['יוסף אנרי, שנה לפני החתונה', 'Joseph Henri, a year before his wedding'], x: ['אותו סטודיו צילם באותה שנה גם את מתילד.', 'The same studio photographed Mathilde that year.'] },
  { id: '22084b', y: 1905, who: ['henriv', 'marcel'], item: 25563, cote: 'AIUPHOT22084', by: 'Albert Baubin', p: 'סלוניקי', t: ['מתילד מלאח', 'Mathilde Mallah'], x: ['הבת של רחל ובת הדודה של יוסף אנרי. הם התחתנו ב־1906.', 'Rachel’s daughter and Joseph Henri’s cousin. They married in 1906.'] },
  { id: '22091', y: 1906, c: 1, who: ['henriv', 'marcel'], item: 25661, cote: 'AIUPHOT22091', by: 'Albert Baubin', p: 'סלוניקי', t: ['מתילד ויוסף אנרי', 'Mathilde and Joseph Henri'], x: ['צולמו אחרי החתונה בסלוניקי, בין 1906 ל־1909.', 'Photographed after their wedding in Salonica, between 1906 and 1909.'] },
  { id: '22083', y: 1913, who: ['marcel', 'rachelmo'], item: 25546, cote: 'AIUPHOT22083', by: '', p: 'סלוניקי', t: ['ארבעה אחים ואחיין אחד', 'Four siblings and a nephew'], x: ['מרסל בן הארבע עם אמו מתילד, הדודות אנרייט ולאה והדוד פפו מלאח, לימים חבר הפרלמנט היווני. הגינה של הווילה בשדרת המלכה אולגה.', 'Marcel, aged four, with his mother Mathilde, his aunts Henriette and Léa, and his uncle Peppo Mallah, later a member of the Greek parliament. At the villa on Queen Olga Avenue.'] },
  { id: '22082', y: 1913, who: ['rachelmo'], item: 25538, cote: 'AIUPHOT22082', by: '', p: 'סלוניקי', t: ['אנרייט מלאח, הבת של רחל', 'Henriette Mallah, Rachel’s daughter'], x: ['בת 18. בפריז התחתנה והתגרשה. נפטרה בצרפת ב־1942.', 'At 18. She married and divorced in Paris, and died in France in 1942.'] },
  { id: '22092', y: 1915, who: ['marcel'], item: 25667, cote: 'AIUPHOT22092', by: '', p: 'סלוניקי', t: ['מרסל, עם מקל הליכה של מבוגרים', 'Marcel with a grown-up’s cane'], x: ['בן שש בערך. לימים מתרגם באו״ם בניו יורק.', 'About six. He later worked as a translator at the UN in New York.'] },
  { id: '22093b', y: 1915, who: ['marcel'], item: 25681, cote: 'AIUPHOT22093', by: '', p: 'סלוניקי', t: ['מרסל הולך לבית הספר עם הקוואס', 'Marcel walks to school with the kavass'], x: ['קוואס היה שומר ומלווה, כמו אלה שעמדו בפתח הקונסוליות.', 'A kavass was a guard and escort, like those who stood at consulate doors.'] },
  { id: '22081', y: 1917, who: ['rachelmo'], item: 25536, cote: 'AIUPHOT22081', by: '', p: 'סלוניקי', t: ['האחיות מלאח תחת שמשייה אחת', 'The Mallah sisters under one parasol'], x: ['אנרייט ושרה, בשנת השריפה הגדולה של סלוניקי.', 'Henriette and Sarah, in the year of Salonica’s great fire.'] },
  { id: '22080', y: 1918, who: ['rachelmo'], item: 25530, cote: 'AIUPHOT22080', by: '', p: 'סלוניקי', t: ['רחל ושתי בנותיה בגינה', 'Rachel and two daughters in the garden'], x: ['רחל יושבת, אנרייט ולאה לידה. 36 שנים אחרי התמונה מהסטודיו.', 'Rachel is seated, with Henriette and Léa. It is 36 years after her studio portrait.'] }
];
// who gets a medallion on the rim of the fan, and where the face is
const FACES = { vitali: ['22089b', .49, .27, .2], henrietm: ['22088b', .53, .265, .21], henriv: ['22085b', .495, .35, .19], menahemo: ['22086b', .517, .3, .22], rachelmo: ['22079', .45, .2, .13], marcel: ['22092', .51, .29, .16] };

const EVENTS = [ // year, about?, title, text, place, source, person, photo
  [1279, 0, ['משה בן שלמה פרג׳ מתרגם ספר רפואה', 'Moses ben Solomon Farraj translates a medical book'], ['קרל הראשון מאנז׳ו, מלך סיציליה, מטיל על רופאו לתרגם מערבית ללטינית את ספר הרפואה של אל־ראזי, ומצווה לצייר אותו בכתב היד לצד המלך. הציור שמור בפריז. השם קרוב, אבל אין הוכחה לקשר ישיר.', 'Charles of Anjou, king of Sicily, has his physician translate the great medical work of al-Razi from Arabic to Latin, and orders his portrait painted in the manuscript beside the king’s own. It is kept in Paris. The name is close, but there is no proof of a direct link.'], 'סיציליה', 'far'],
  [1492, 0, ['בני פרג׳ ופראצ׳ה בגירוש ספרד', 'Farags and Faraches in the expulsion from Spain'], ['במסמכי הגירוש מופיעים אברהם פראיג מטרואל, ינטו פרג׳ שמכר את בית הכנסת של מגאיון, ומשה, יוסף ושמואל פראצ׳ה מקסטיליה.', 'The papers of the expulsion name Abraham Fraig of Teruel, Yento Farag, who sold the synagogue of Magallón, and Moses, Joseph and Samuel Farache of Castile.'], 'טרואל', 'blog'],
  [1507, 0, ['יצחק אבן פרג׳ מגיע לסלוניקי', 'Isaac ibn Faraj reaches Salonica'], ['אחרי הפוגרום בליסבון ב־1506 הוא מפליג לשם עם שני ילדיו, קלרה ויעקב.', 'After the Lisbon massacre of 1506 he sails there with his two children, Clara and Jacob.'], 'סלוניקי', 'blog'],
  [1544, 0, ['המצבה הראשונה', 'The first gravestone'], ['יוסף פרג׳י נקבר בסלוניקי. זה האזכור הראשון של השם בספרי בית העלמין.', 'Joseph Faraggi is buried in Salonica. It is the first mention of the name in the cemetery books.'], 'סלוניקי', 'blog'],
  [1566, 0, ['יהודה פרג׳י יוצא בשליחות מפזארו', 'Judah Faraggi is sent out from Pesaro'], ['הקהילה שולחת אותו לשכנע את סוחרי האימפריה העות׳מאנית להחרים את נמל אנקונה, אחרי ששרפו שם אנוסים.', 'His community sends him to persuade the merchants of the Ottoman Empire to boycott the port of Ancona, where conversos had been burned.'], 'פזארו', 'blog'],
  [1648, 0, ['הספרים של יצחק פרג׳י מגיעים לקיימברידג׳', 'Isaac Faraggi’s books come to Cambridge'], ['הספרייה מקבלת את האוסף שלו מהספרן הלונדוני ג׳ורג׳ תומסון. בקטלוג החדש מתוארים 26 פריטים.', 'The library acquires his collection from the London bookseller George Thomason. The modern catalogue describes 26 items.'], "קיימברידג'", 'camb'],
  [1778, 0, ['סימון פרג׳י מתרגם בקונסוליה', 'Simon Faraggi interprets at the consulate'], ['כאן מתחיל הקו הישיר, בקונסוליה הצרפתית בסלוניקי.', 'The direct line starts here, at the French consulate in Salonica.'], 'סלוניקי', 'guide', 'simon'],
  [1850, 1, ['ההלוואות של יום ראשון', 'The Sunday loans'], ['יוספאצ׳י פרג׳י מלווה כסף לעניי סרס בלי ריבית, מיום ראשון עד יום שישי.', 'Yossephatchi Faraggi lends money to the poor of Serres, interest free, from Sunday to Friday.'], 'סרס', 'covm', 'joseph1'],
  [1865, 0, ['משה פרג׳י עומד בראש כי״ח בסרס', 'Moise Faraggi heads the Alliance in Serres'], ['בעשור הזה בני המשפחה פעילים בכל ישראל חברים גם בוולוס, בסלוניקי ובלאריסה.', 'In these years the family is also active in the Alliance Israélite in Volos, Salonica and Larissa.'], 'סרס', 'list', 'moisej'],
  [1876, 0, ['ילד בן חמש מגיע לירושלים', 'A boy of five arrives in Jerusalem'], ['ליפמן יהושע, לימים איכר בזכרון יעקב וסבא של כרמלה, אשתו של מוריס, עולה עם אמו האלמנה מקרלין שליד פינסק.', 'Lipman Yehoshua, later a farmer in Zikhron Ya’akov and grandfather of Maurice’s wife Carmela, comes with his widowed mother from Karlin, near Pinsk.'], 'ירושלים', 'tid', 'maurice1'],
  [1880, 0, ['אנרייט מצטלמת אצל הצלם של הסולטן', 'Henriette sits for the Sultan’s photographer'], ['התצלום הקדום ביותר שנמצא של מישהו מהמשפחה.', 'The earliest photograph of a family member found so far.'], 'איסטנבול', 'aiu', 'henrietm', '22088b'],
  [1886, 0, ['השעון השבור של ז׳אק', 'Jacques’s broken watch'], ['כתב עת לחינוך חירשים מדפיס חיבור של ז׳אק פרג׳י, תלמיד במכון לחירשים בפריז, בלי לתקן אותו: ביום ראשון הלך לרחוב ריבולי לחפש שען, כי השעון שלו נשבר.', 'A journal on deaf education prints, uncorrected, a composition by Jacques Faraggi, a pupil at the Paris Institution for the Deaf. One Sunday he walked to the rue de Rivoli to find a watchmaker, because his watch was broken.'], 'פריז', 'deaf', 'jacquesm'],
  [1894, 0, ['ציוד לרופאי שיניים, לראשונה ביוון', 'Dental supplies come to Greece'], ['מוריס רפאל פרג׳י פותח חנות בסרס. החברה קיימת עד היום.', 'Maurice Raphael Faraggi opens a shop in Serres. The company still exists.'], 'סרס', 'dent', 'mauricer'],
  [1908, 0, ['ויטלי פרג׳י נבחר לפרלמנט העות׳מאני', 'Vitali Faraggi is elected to the Ottoman parliament'], ['חודשים אחרי מהפכת הטורקים הצעירים, הוא נבחר מטעם איסטנבול.', 'Months after the Young Turk revolution he becomes a deputy for Istanbul.'], 'איסטנבול', 'trw', 'vitali', '22089b'],
  [1909, 0, ['בית ספר לחירשים בסלוניקי', 'A school for the deaf in Salonica'], ['ז׳אק פרג׳י, חירש בעצמו ובוגר המכון לחירשים בפריז, עוזר להקים אותו. לומדים בו כחמישים ילדים, רובם עניים, עד שהמלחמה סוגרת אותו.', 'Jacques Faraggi, deaf himself and a former pupil of the Paris Institution, helps to found it. About fifty children study there, most of them poor, until the war closes it.'], 'סלוניקי', 'deaf', 'jacquesm'],
  [1913, 0, ['סרס נשרפת', 'Serres burns'], ['הצבא הבולגרי הנסוג מצית את העיר. נשרפים בית הכנסת הגדול, בית הספר ו־115 מתוך 140 בתי היהודים.', 'The retreating Bulgarian army sets the town on fire. The great synagogue, the school and 115 of 140 Jewish homes are lost.'], 'סרס', 'serr', 'joseph2'],
  [1916, 0, ['משחת השיניים הראשונה ביוון', 'The first toothpaste in Greece'], ['החברה של מוריס פרג׳י, עכשיו באתונה, מתחילה לייבא את Kolynos.', 'Maurice Faraggi’s firm, now in Athens, begins importing Kolynos.'], 'אתונה', 'dent', 'mauricer'],
  [1918, 0, ['מוריס פרג׳י נולד בקומוטיני', 'Maurice Faraggi is born in Komotini'], ['העיר בשליטת בולגריה באותן שנים.', 'The town is under Bulgarian rule in those years.'], 'קומוטיני', 'list', 'maurice1'],
  [1920, 0, ['שלושה דרכונים בדרך לפריז', 'Three passports on the way to Paris'], ['הענף של אנרי עוזב את סלוניקי עם דרכון עות׳מאני, אחר כך יווני, ולבסוף צרפתי.', 'Henri’s branch leaves Salonica with an Ottoman passport, then a Greek one, and finally a French one.'], 'פריז', 'cgj', 'armand'],
  [1925, 0, ['מלכה עולה מפולין', 'Malka leaves Poland'], ['בחיפה היא פוגשת את משה צוקרמן, שמגיע על סוס. הבת שלהם כרמלה תתחתן עם מוריס.', 'In Haifa she meets Moshe Zuckerman, who rides up on a horse. Their daughter Carmela will marry Maurice.'], 'חיפה', 'rish', 'maurice1'],
  [1931, 0, ['קהילת סרס מכפילה את עצמה', 'The community of Serres doubles'], ['725 נפש, בעיקר בזכות העבודה שיוסף אברהם פרג׳י נותן לפועלי טבק מובטלים.', 'It reaches 725 people, mainly because Joseph Abraham Faraggi hires unemployed tobacco workers.'], 'סרס', 'ritz', 'josephab'],
  [1933, 0, ['נחנך בית הכנסת בית יוסף', 'The Bet Yosef synagogue opens'], ['4 ביוני. יוסף אברהם פרג׳י בנה אותו על חשבונו, ליד בית הספר.', '4 June. Joseph Abraham Faraggi built it at his own expense, beside the school.'], 'סרס', 'lion', 'josephab'],
  [1943, 0, ['עורכי הדין היהודים נמחקים', 'The Jewish lawyers are struck off'], ['ב־25 בפברואר נמחק מנחם פרג׳י מלשכת עורכי הדין של סלוניקי, עם שאר חבריו היהודים. הלשכה ציינה שהוא גויס לצבא יוון במלחמה האחרונה.', 'On 25 February Menahem Faraggi is removed from the Salonica bar with its other Jewish members. The bar had pointed out that he was called up to the Greek army in the last war.'], 'סלוניקי', 'law'],
  [1943, 0, ['קהילת סרס מגורשת', 'The community of Serres is deported'], ['בלילה שבין 3 ל־4 במרץ נעצרים יהודי העיר. בדראמה כולאים את היהודים במחסן הטבק של יוסף פרג׳י. באותה שנה נרצחים גם בני המשפחה במונסטיר, בסקופיה, בקסטוריה ובסלוניקי.', 'On the night of 3 March the Jews of the town are arrested. In Drama they are held in Joseph Faraggi’s tobacco warehouse. That year members of the family are also murdered from Monastir, Skopje, Kastoria and Salonica.'], 'סרס', 'dra'],
  [1943, 0, ['אדלה פרג׳י בורחת לפרטיזנים', 'Adela Faraggi escapes to the partisans'], ['בזמן שהחיילים עוברים מבית לבית במונסטיר, היא מתחבאת עם שתי חברות בבית מלאכה של עגלון.', 'While soldiers go from house to house in Monastir, she hides with two friends in a cartwright’s workshop.'], 'מונסטיר', 'cen', 'adela'],
  [1943, 0, ['אלברטו ומימי בורחים מסקופיה', 'Alberto and Mimi flee Skopje'], ['יום לפני המעצרים. בכלא בקוסובו הם רואים את הרכבת שלוקחת את המשפחות שלהם לטרבלינקה.', 'They leave a day before the arrests. From a prison in Kosovo they see the train taking their families to Treblinka.'], 'סקופיה', 'bart', 'albertr'],
  [1948, 0, ['יהודה פרג׳י נופל בנגב', 'Yehuda Faraggi falls in the Negev'], ['שמו מופיע ברשימה של יהודים יוצאי יוון שנפלו במלחמת העצמאות. נכתב בה שבא מטריקלה ונפל בקרבות הנגב. הקשר שלו לענף טריקלה בעץ לא ידוע.', 'His name is on a list of Jews from Greece who fell in Israel’s War of Independence. It says he came from Trikala and fell in the battles of the Negev. How he was related to the Trikala branch here is not known.'], 'טריקלה', 'jcti'],
  [1952, 0, ['מיליון דרכמות לזכר דוד פרג׳י', 'A million drachmas in memory of David Faraggi'], ['הוא מת בווינה. חברת הטבק האוסטרו־יוונית, שהיה סגן הנשיא שלה, תורמת לזכרו למוסדות הצדקה של קהילת סלוניקי.', 'He dies in Vienna. The Austro-Hellenic Tobacco Company, whose vice president he was, gives to the charities of the Salonica community in his memory.'], 'וינה', 'jct', 'davidj2'],
  [1971, 0, ['אנרייט פרג׳י בראש החברה הצרפתית לפיזיקה', 'Henriette Faraggi heads the French Physical Society'], ['הנכדה של ויטלי, והאישה הראשונה בתפקיד.', 'Vitali’s granddaughter, and the first woman to hold the post.'], 'פריז', 'hen', 'henriette'],
  [2026, 0, ['השם פרג׳י מוצע למגדל אייפל', 'The name Faraggi is proposed for the Eiffel Tower'], ['עיריית פריז מפרסמת 72 שמות של מדעניות, מול 72 שמות הגברים שכבר חקוקים במגדל. אנרייט מתיו־פרג׳י ברשימה. כשפורסמה, היא עוד חיכתה לחוות הדעת של שלוש אקדמיות.', 'The City of Paris publishes 72 names of women scientists, to match the 72 men already inscribed on the tower. Henriette Mathieu-Faraggi is among them. When published, the list was still waiting for the opinion of three academies.'], 'פריז', 'eif', 'henriette']
];

const DOCS = [
  ['k1', 1544, ['המצבה של יוסף פרג׳י', 'Joseph Faraggi’s gravestone'], ['ספרי המצבות של מולכו ועמנואל', 'Cemetery books of Molho and Emmanuel'], ['בית העלמין של סלוניקי נהרס, אבל נוסחי המצבות פורסמו בשני ספרים.', 'The cemetery of Salonica was destroyed, but its inscriptions were published in two books.'], [], 'blog'],
  ['k2', 1648, ['כתבי היד של יצחק פרג׳י', 'Isaac Faraggi’s manuscripts'], ['ספריית אוניברסיטת קיימברידג׳', 'Cambridge University Library'], ['הספרייה מזכירה עשרה כתבי יד עבריים. בקטלוג של סטפן רייף יש 26 פריטים, ברפואה, בהלכה ובקבלה. על הכריכות מוטבע השם Isaac Fragi.', 'The library speaks of ten Hebrew manuscripts. Stefan Reif’s catalogue lists 26 items on medicine, law and Kabbalah, with the owner’s name stamped on the bindings.'], [], 'camb'],
  ['k3', 1780, ['מסמכי הקונסוליה הצרפתית', 'Papers of the French consulate'], ['ארכיוני הקונסוליה בסלוניקי', 'Consular archives, Salonica'], ['סימון רשום כאן בשם Farach. זה המסמך הקדום ביותר של הקו הישיר.', 'They call Simon "Farach". This is the oldest document of the direct line.'], ['simon'], 'guide'],
  ['k4', 1865, ['עלוני כל ישראל חברים', 'Bulletins of the Alliance Israélite'], ['ספריית כי״ח בפריז', 'Alliance library, Paris'], ['רשימות החברים והנשיאים בסרס, בוולוס, בסלוניקי ובמונסטיר, 1864 עד 1885.', 'Members and presidents in Serres, Volos, Salonica and Monastir, 1864 to 1885.'], ['moisej', 'haimj', 'david1', 'abrahame', 'elia'], 'list'],
  ['k5', 1878, ['המכתבים של אליה רפאל', 'The letters of Elia Raphael'], ['ארכיון כי״ח בפריז', 'Alliance archive, Paris'], ['מכתבים רבים שכתב לפריז, עם שלושה איותים שונים של השם.', 'Many letters to Paris, with three different spellings of the name.'], ['elia'], 'mon'],
  ['k12', 1900, ['אוסף אנה־מריה פרג׳י', 'The Anna-Maria Faraggi collection'], ['ארכיון המדינה בסרס, AUV021.01', 'State Archives, Serres, AUV021.01'], ['תצלומים של ויטלי ושל יוסף, סוחר טבק, מ־1900 ו־1901. ייתכן שאלה אותם דיוקנאות שבאלבום, וייתכן שיש שם אחרים.', 'Photographs of Vitali and of Joseph, a tobacco merchant, from 1900 and 1901. They may be the portraits in the album here, or others.'], ['vitali', 'henriv'], 'gak'],
  ['k9', 1911, ['Catalogue Dentaire de Maurice Faraggi', 'Catalogue Dentaire de Maurice Faraggi'], ['אתר החברה באתונה', 'Company history, Athens'], ['קטלוג מאויר בצרפתית לרופאי השיניים של האימפריה העות׳מאנית ובולגריה.', 'An illustrated catalogue in French for the dentists of the Ottoman Empire and Bulgaria.'], ['mauricer'], 'dent'],
  ['k6', 1912, ['שלושה דרכונים', 'Three passports'], ['מתואר בכתב העת של CGJ', 'Described in the CGJ review'], ['עות׳מאני, יווני וצרפתי, של משפחה אחת.', 'Ottoman, Greek and French, all of one family.'], ['henriv', 'armand'], 'cgj'],
  ['k10', 1927, ['חוזה למחסן טבק', 'Contract for a tobacco warehouse'], ['לשכת רישום המקרקעין בסרס, 11/4312', 'Serres land registry, 11/4312'], ['יצחק משה פרג׳י מקבל חצי ממגרש ברובע ארבטצי, והשותפים בונים עליו מחסן.', 'Isaac Moise Faraggi receives half of a plot in the Arabatzi quarter, and the partners build a warehouse on it.'], ['isaacm2'], 'ritz'],
  ['k11', 1930, ['המחסן בקילקיס', 'The warehouse in Kilkis'], ['רחוב פנאיוטו 50, קילקיס', '50 Panagiotou Street, Kilkis'], ['בניין של שלוש קומות שבנה דוד פרג׳י והשכיר לחברה האוסטרו־יוונית. שופץ ב־2014, ומתקיימות בו תערוכות. אפשר לבקר בו.', 'A three-storey building that David Faraggi leased to the Austro-Hellenic company. Restored in 2014 and used for exhibitions. You can visit it.'], ['davidj2'], 'kil'],
  ['k7', 1940, ['אוסף סוחר הטבק דוד פרג׳י', 'Papers of David Faraggi, tobacco merchant'], ['ארכיון המדינה בקאוולה, ABE 631', 'State Archives, Kavala, ABE 631'], ['42 מסמכים מ־1940 ו־1941, בעיקר על נכסים וחוזי שכירות. הארכיון מספק עותקים.', '42 documents from 1940 and 1941, mostly about properties and leases. The archive supplies copies.'], ['davidj2'], 'ehri'],
  ['k8', 1943, ['רשימת המגורשים ממונסטיר', 'The deportation list of Monastir'], ['קולונומוס ווסקוביץ׳־ואנגלי, סקופיה 1986', 'Kolonomos and Vesković-Vangeli, Skopje 1986'], ['כתובות, גילים ומקצועות של המגורשים.', 'Addresses, ages and occupations of the deported.'], ['davidmo', 'abrahamis', 'moiser'], 'list'],
  ['k13', 1946, ['רישום הנישואים של מרגריט', 'Marguerite’s marriage record'], ['קהילת יהודי סלוניקי, רישום 170 מאתונה', 'Jewish Community of Thessaloniki, Athens record 170'], ['כתובים בו שמות הוריה, יוסף ולאה פרג׳י, ומקום הלידה, סרס. הסריקה פתוחה ברשת.', 'It names her parents, Joseph and Lea Faraggi, and her birthplace, Serres. The scan is online.'], ['margj', 'lead'], 'jctm'],
  ['k14', 1952, ['מכתב התודה לחברת הטבק', 'The letter of thanks to the tobacco company'], ['קהילת יהודי סלוניקי', 'Jewish Community of Thessaloniki'], ['הקהילה מודה על תרומה של מיליון דרכמות לזכר דוד פרג׳י, סגן נשיא החברה, שמת בווינה. הסריקה פתוחה ברשת.', 'The community thanks the company for a million drachmas in memory of David Faraggi, its vice president, who died in Vienna. The scan is online.'], ['davidj2'], 'jct']
];

// story: {k} cites a source, [id|text] opens a person, a line starting with @ is a photograph
const STORY = [
  [['הקו הישיר', 'The direct line'], '*line'],
  [['מאין השם', 'Where the name comes from'],
    ['אף אחד לא יודע בוודאות. הסברה הרווחת היא שהמקור הוא השם הערבי פרג׳, ושבספרד כתבו אותו Farache. בספרדית אין צליל "ג׳", ובאיטליה ובאימפריה העות׳מאנית הפך השם לפרג׳י.{blog} רמז אחד נמצא בקו הישיר עצמו: ב־1780 [simon|סימון] עדיין רשום אצל הצרפתים בשם Farach.{guide}', 'Nobody knows for certain. The common view is that it began as the Arabic name Faraj, written Farache in Spain. Spanish has no "j" sound like the English one, and in Italy and the Ottoman Empire the name became Faraggi.{blog} One clue sits in the direct line itself: in 1780 the French still wrote [simon|Simon] down as Farach.{guide}'],
    ['במאה ה־16 התפללו בני המשפחה בסלוניקי בארבעה בתי כנסת שונים, וייתכן שכבר אז היו אלה כמה משפחות. גם בעץ הזה שבעת הענפים לא מחוברים בראשם.', 'In the sixteenth century the family prayed in four different synagogues in Salonica, so there may already have been several families. In this tree, too, the seven branches do not meet at the top.']],
  [['ההלוואות של יום ראשון', 'The Sunday loans'],
    ['בסביבות 1805 הקו עובר מסלוניקי לסרס, עיר מסחר צפונית־מזרחית לה. שם חי [joseph1|יוסף מנחם], שכולם קראו לו יוספאצ׳י. מרקדו קובו, המורה שכתב את תולדות הקהילה, מתאר מה עשה: הוא שם בצד חלק מכספו, ובכל יום ראשון בבוקר עברו אצלו אבות משפחה עניים ולוו סכום, בלי ריבית. ביום שישי אחר הצהריים החזירו אותו, וביום ראשון לוו שוב.{covm}', 'Around 1805 the line moves from Salonica to Serres, a trading town to the north-east. That is where [joseph1|Joseph Menahem] lived, known to everyone as Yossephatchi. Mercado Covo, the teacher who wrote the history of the community, describes what he did. He set part of his money aside, and every Sunday morning poor fathers came by and borrowed from it, without interest. On Friday afternoon they brought it back, and on Sunday they borrowed again.{covm}'],
    ['קובו מסביר שיהודי סרס סירבו לקבל צדקה, גם כשלא היה להם מה לאכול. הלוואה לשבוע עבודה הם יכלו לקבל בלי להתבייש.', 'Covo explains that the Jews of Serres refused charity, even when they had nothing to eat. A loan for a week’s work was something they could accept without shame.']],
  [['הקונסול והציר', 'The consul and the deputy'],
    ['הבן של יוספאצ׳י, [moisej|משה], היה קונסול של אוסטרו־הונגריה ונשיא כל ישראל חברים בסרס.{covm}{list} הנכד, [vitali|ויטלי], למד עם קומץ בני עשירים אצל מורה פרטי לצרפתית. את המורה גירשו מהעיר, ולפי גרסה אחת בגלל שמרנים שפחדו שהצרפתית תדחק את העברית.{covm}', 'Yossephatchi’s son [moisej|Moise] was consul of Austria-Hungary and president of the Alliance Israélite in Serres.{covm}{list} His grandson [vitali|Vitali] was one of a few boys from wealthy homes who had a private French teacher. The teacher was driven out of town, by one account because conservatives feared French would push out Hebrew.{covm}'],
    '@22089b',
    ['ויטלי היה לעורך דין באיסטנבול וליועץ המשפטי של מונופול הטבק. הוא הצטרף לטורקים הצעירים, וב־1908, אחרי המהפכה, נבחר לפרלמנט העות׳מאני. ב־1912 עמד בראש ועדת התקציב.{trw}{vit} לפי השחזור הוא בן דודו של [joseph2|יוסף], הסבא־רבא של יותם.', 'Vitali became a lawyer in Istanbul and legal adviser to the tobacco monopoly. He joined the Young Turks, and in 1908, after their revolution, was elected to the Ottoman parliament. In 1912 he chaired its budget committee.{trw}{vit} If the reconstruction is right, he was a cousin of [joseph2|Joseph], Yotam’s great-grandfather.']],
  [['סלוניקי, בסטודיו', 'Salonica, in the studio'],
    ['התצלומים באלבום הגיעו לארכיון של כל ישראל חברים מאוסף משפחתי.{aiu} רואים בהם שני ענפים שהתחתנו שוב ושוב: [henrietm|אנרייט] מענף עובדיה נישאה לוויטלי מענף סימון, והבן שלהם [henriv|יוסף אנרי] נישא לבת דודתו מתילד, הבת של [rachelmo|רחל].', 'The photographs in the album reached the Alliance archive from a family collection.{aiu} They show two branches that kept marrying each other. [henrietm|Henriette] of the Ovadia branch married Vitali of the Simon branch, and their son [henriv|Joseph Henri] married his cousin Mathilde, the daughter of [rachelmo|Rachel].'],
    '@22079 22091',
    ['ב־1915 צילמו את [marcel|מרסל], הבן של מתילד ויוסף אנרי, הולך לבית הספר יד ביד עם שומר בתרבוש. סלוניקי הייתה אז יוונית כבר שלוש שנים.', 'In 1915 someone photographed [marcel|Marcel], the son of Mathilde and Joseph Henri, walking to school hand in hand with a guard in a fez. By then Salonica had been Greek for three years.'],
    '@22093b 22080'],
  [['עיר של טבק', 'A town of tobacco'],
    ['ב־1913 הצבא הבולגרי הנסוג הצית את סרס. בית הכנסת הגדול, בית הספר ורוב בתי היהודים נשרפו, והמשפחות התפזרו לדראמה, לסלוניקי ולבולגריה.{serr}{covm} [joseph2|יוסף] ואלווירה נמצאים אחר כך בצד הבולגרי: [maurice1|מוריס] נולד בקומוטיני ב־1918, ו[nelly|נלי] בסופיה ב־1923. למה עברו לשם, לא כתוב.', 'In 1913 the retreating Bulgarian army set Serres on fire. The great synagogue, the school and most Jewish homes burned, and families scattered to Drama, Salonica and Bulgaria.{serr}{covm} [joseph2|Joseph] and Elvira turn up on the Bulgarian side: [maurice1|Maurice] was born in Komotini in 1918 and [nelly|Nelly] in Sofia in 1923. Why they moved is not recorded.'],
    ['מי שהקים את הקהילה מחדש היה קרוב אחר, [josephab|יוסף אברהם], כנראה גיסו של יוסף וסגן נשיא חברת הטבק האוסטרו־יוונית. הוא נתן עבודה לפליטים ולפועלי טבק מובטלים מדראמה, מקאוולה ומסלוניקי, ועד 1931 הקהילה הוכפלה ל־725 נפש.{ritz} הוא כיסה את הגירעונות של בית הספר, וב־1933 בנה את בית הכנסת בית יוסף.{lion} קובו כותב שבלעדיו הקהילה הייתה אבודה.{covm}', 'The man who rebuilt the community was another relative, [josephab|Joseph Abraham], probably Joseph’s brother-in-law and vice president of the Austro-Hellenic Tobacco Company. He hired refugees and unemployed tobacco workers from Drama, Kavala and Salonica, and by 1931 the community had doubled to 725 people.{ritz} He covered the school’s deficits, and in 1933 built the Bet Yosef synagogue.{lion} Without him, Covo writes, the community would have been lost.{covm}'],
    ['[davidj2|דוד], כנראה הבן שלו, בנה מחסני טבק. אחד מהם עומד עד היום בקילקיס, משופץ, ומתקיימות בו תערוכות.{kil} גם הוא היה סגן נשיא החברה. ב־1952 הוא מת בווינה, והחברה תרמה לזכרו מיליון דרכמות למוסדות הצדקה של קהילת סלוניקי.{jct}', '[davidj2|David], probably his son, built tobacco warehouses. One of them still stands in Kilkis, restored, and hosts exhibitions.{kil} He too was the company’s vice president. In 1952 he died in Vienna, and the company gave a million drachmas in his memory to the charities of the Salonica community.{jct}']],
  [['משחת שיניים, טבק ופיזיקה', 'Toothpaste, tobacco and physics'],
    ['[mauricer|מוריס רפאל] מכר ציוד לרופאי שיניים בסרס, באיסטנבול ובאתונה, והביא ליוון את משחת השיניים הראשונה.{dent} [elia|אליה רפאל] מוולוס עמד בראש כל ישראל חברים בשלוש ערים, וצאצאיו הגיעו לחיפה.{mon} [ovadiat|עובדיה] מטריקלה, סוחר טבק, נדד עם ילדיו לירושלים, לאסונסיון ולבואנוס איירס.{list} [donato|דונטו] מוולוס היגר לארצות הברית וחי יותר ממאה שנה.{list}', '[mauricer|Maurice Raphael] sold dental supplies in Serres, Istanbul and Athens, and brought Greece its first toothpaste.{dent} [elia|Elia Raphael] of Volos headed the Alliance Israélite in three towns, and his descendants reached Haifa.{mon} [ovadiat|Ovadia] of Trikala, a tobacco merchant, wandered with his children to Jerusalem, Asunción and Buenos Aires.{list} [donato|Donato] of Volos emigrated to the United States and lived more than a hundred years.{list}'],
    ['[henriette|אנרייט], הנכדה של ויטלי, נולדה בפריז ב־1915. היא עבדה עם אירן ז׳וליו־קירי במכון הרדיום, חקרה את גרעין האטום, וב־1971 הייתה לאישה הראשונה בראש החברה הצרפתית לפיזיקה.{hen} ב־2026 הופיע שמה ברשימה של 72 מדעניות ששמותיהן הוצעו למגדל אייפל.{eif}', '[henriette|Henriette], Vitali’s granddaughter, was born in Paris in 1915. She worked with Irène Joliot-Curie at the Radium Institute, studied the atomic nucleus, and in 1971 became the first woman to head the French Physical Society.{hen} In 2026 her name was on the list of 72 women scientists proposed for the Eiffel Tower.{eif}']],
  [['החברה של L’Express', 'The woman from L’Express'],
    ['עוד ענף הגיע לפריז דרך איסטנבול. [eliai|אליה], רופא, היה הנכד של אותו מנחם שממנו יוצא הקו הישיר. הבת שלו [elda|אלדה] התחתנה עם סאלח גורדג׳י, מהפכן ועיתונאי מהטורקים הצעירים.{gir} הבת שלהם, ליאה פראנס, התפרסמה בשם [giroud|פרנסואז ז׳ירו]: ממייסדי השבועון L’Express, ואחר כך חברה בממשלת צרפת.{girf} לפי השחזור היא ומוריס בני דודים מדרגה שלישית.', 'Another branch reached Paris by way of Istanbul. [eliai|Elia], a physician, was a grandson of the same Menahem the direct line comes from. His daughter [elda|Elda] married Salih Gourdji, a revolutionary and journalist among the Young Turks.{gir} Their daughter, Léa France, became famous as [giroud|Françoise Giroud], co-founder of the weekly L’Express and later a member of the French government.{girf} If the reconstruction is right, she and Maurice were third cousins.'],
    ['אלדה וז׳ירו הסתירו שהן יהודיות. ב־1942, בצרפת של וישי, כתב להן כומר תעודות טבילה עם תאריך מזויף מ־1917, ובזו של אלדה הוסיף שהיא ויתרה על האמונה המוסלמית. רק ב־1988 כתבה ז׳ירו לנכד שלה שאלדה נולדה יהודייה, ושהיא מפרה בכך שבועה שנתנה לה על ערש דווי.{bap}', 'Elda and Giroud hid that they were Jewish. In 1942, in Vichy France, a priest wrote them baptism certificates falsely dated 1917, and on Elda’s he added that she had renounced the Muslim faith. Only in 1988 did Giroud write to her grandson that Elda was born Jewish, breaking an oath she had sworn at her deathbed.{bap}']],
  [['1943', '1943'],
    ['בלילה שבין 3 ל־4 במרץ עצרו את יהודי סרס ודראמה, שהיו תחת כיבוש בולגרי. בדראמה כלאו אותם במחסן הטבק של [josephab|יוסף פרג׳י], ומשם גורשו. ההריסות של המחסן עומדות היום ליד האנדרטה לזכרם.{dra}', 'On the night of 3 March the Jews of Serres and Drama, under Bulgarian occupation, were arrested. In Drama they were locked in [josephab|Joseph Faraggi]’s tobacco warehouse, and from there deported. Its ruins stand today beside their memorial.{dra}'],
    ['שבוע אחר כך הגיע תורה של מונסטיר. [adela|אדלה פרג׳י] ושתי חברות ישנו באותו לילה בבית מלאכה של עגלון. בבוקר שמעו את החיילים דופקים על הדלתות.{cen} אדלה הצטרפה לפרטיזנים, ואחרי המלחמה עלתה לארץ.{yad}', 'A week later it was Monastir’s turn. [adela|Adela Faraggi] and two friends spent that night in a cartwright’s workshop. In the morning they heard soldiers banging on the doors.{cen} Adela joined the partisans, and after the war left for Israel.{yad}'],
    ['[albertr|אלברטו] ומימי נמלטו מסקופיה ב־10 במרץ, יום לפני המעצרים. הם חיו באלבניה כמוסלמים עם תעודות מזויפות, ונכנסו לכלא כמה פעמים. כשחזרו, חיכו שנה שמישהו מהמשפחה ישוב, ואיש לא שב. [palomba|פלומבה], דודתו של אלברטו שהיגרה לצ׳ילה עשרות שנים קודם, השיגה להם אשרה.{bart}', '[albertr|Alberto] and Mimi escaped from Skopje on 10 March, a day before the arrests. They lived in Albania as Muslims with forged papers and were jailed several times. When they returned they waited a year for someone from the family to come back, and no one did. [palomba|Palomba], Alberto’s aunt, who had emigrated to Chile decades earlier, made their visa possible.{bart}'],
    '*names'],
  [['הצד של כרמלה', 'Carmela’s side'],
    ['[maurice1|מוריס] התחתן עם כרמלה צוקרמן (1927–1981), ממשפחה של איכרים מהעלייה הראשונה. סבא שלה, ליפמן יהושע, עלה ב־1876 בן חמש עם אמו האלמנה, התייתם גם ממנה, וקיבל את שם המשפחה של גיסו. בן 13 כבר עבד בבניין הבתים הראשונים של עקרון, היום מזכרת בתיה. אחר כך היה איכר בזכרון יעקב, חזן ומנגן, ובמשק שלו עבדו ישראל גלעדי ואלכסנדר זייד, ממייסדי השומר.{tid}', '[maurice1|Maurice] married Carmela Zuckerman (1927–1981), from a family of early farming settlers. Her grandfather, Lipman Yehoshua, arrived in 1876 at the age of five with his widowed mother, lost her too, and took his brother-in-law’s surname. At 13 he was already working on the first houses of Ekron, today Mazkeret Batya. He became a farmer in Zikhron Ya’akov, a cantor and a musician, and Israel Giladi and Alexander Zaid, founders of Hashomer, worked on his farm.{tid}'],
    ['הבן שלו משה הגיע יום אחד על סוס לחנות של גיסו בחיפה, ושם עבדה מלכה, חלוצה מפולין. הם התחתנו, ונסעו עם כרמלה הקטנה ואחיה בשתי עגלות לאבן יהודה, לפני שהיה לצריף שלהם גג. משה היה שם קצב, גידל אווזים וייצר גזוז בשם "רוויה", עד שהבקבוקים התחילו להישבר.{rish} שמלכה ומשה הם ההורים של כרמלה, אשתו של מוריס, יודעים במשפחה, וזה מתאים גם לשם, לשנים ולאבן יהודה. תעודה עוד לא נמצאה.', 'One day his son Moshe rode up to his brother-in-law’s shop in Haifa, where Malka, a pioneer from Poland, was working. They married, and took little Carmela and her brother in two carts to Even Yehuda, before their hut had a roof. Moshe was a butcher there, raised geese, and bottled a soft drink called Revaya until the bottles began to break.{rish} That Malka and Moshe were the parents of Carmela, Maurice’s wife, is known in the family, and it fits the name, the years and Even Yehuda. No certificate has been found yet.']],
  [['מי אסף את כל זה', 'Who gathered all this'],
    ['[moshe|משה אלי פרג׳י], כימאי מעומר, התחיל מסיפור ששמע מסבתו אסתר.{covo} הוא חיפש בעלוני כל ישראל חברים, בבתי קברות וברשימות מהגרים, וכתב לקרובים בכל העולם. יחד עם אן־מארי ריכנר־פרג׳י הוציא רשימה של כמעט 500 בני משפחה, והיא הבסיס של העץ הזה.{list} פרויקט ה־DNA של המשפחה מוקדש לזכרו.{dna}', '[moshe|Moshe Elie Faraggi], a chemist from Omer, Israel, began with a story he heard from his grandmother Esther.{covo} He searched Alliance bulletins, cemeteries and immigration lists, and wrote to relatives all over the world. With Anne-Marie Rychner-Faraggi he published a list of almost 500 family members, and this tree is built on it.{list} The family’s DNA project is dedicated to his memory.{dna}']],
  [['מה עדיין לא יודעים', 'What we still don’t know'],
    ['הרשימה לא אומרת מי הבן של מי, אלא רק את שם האב. לכן חלק מהקשרים בעץ הם שחזור, והם מסומנים בקו מקווקו. החוליה החלשה בקו הישיר היא בין [david1|דוד] ליוסף מנחם. על הנשים כתוב הרבה פחות: על אסתרינה אשכנזי ועל אלווירה מיכאל אין אפילו שנת לידה.', 'The list does not say who was whose child, only each father’s name. So some of the links in this tree are reconstructions, marked with a dashed line. The weakest one in the direct line is between [david1|David] and Joseph Menahem. Far less was written about the women: for Esterina Ashkenazi and Elvira Michael there is not even a year of birth.']],
  [['מקורות', 'Sources'], '*sources']
];

const UI = {
  title: ['משפחת פרג׳י', 'The Faraggi family'], lead: ['שמונה דורות, מהקונסוליה הצרפתית בסלוניקי של 1778 ועד היום.', 'Eight generations, from the French consulate in Salonica in 1778 to today.'],
  key: ['הקו הישיר', 'The direct line'], key2: ['קשר משוער', 'Inferred link'], tree: ['עץ', 'Tree'], album: ['אלבום', 'Album'], timeline: ['ציר זמן', 'Timeline'], places: ['מקומות', 'Places'], story: ['הסיפור', 'Story'],
  walk: ['לטוס לאורך הדורות', 'Fly through the generations'], onlyLine: ['רק הקו הישיר', 'Direct line only'], all: ['כל המשפחה', 'Whole family'], search: ['חיפוש', 'Search'], other: ['English', 'עברית'], back: ['לתיק העבודות', 'Portfolio'],
  albumLead: ['דיוקנאות מאיסטנבול ומסלוניקי, 1880 עד 1918, מהאוסף הדיגיטלי של כל ישראל חברים.', 'Portraits from Istanbul and Salonica, 1880 to 1918, from the digital collection of the Alliance Israélite Universelle.'], docs: ['מסמכים', 'Documents'], docsLead: ['איפה שמורים הניירות של המשפחה. רק של שניים מהם נמצאה סריקה ברשת.', 'Where the family’s papers are kept. Scans of only two of them turned up online.'],
  stories: ['סיפורים', 'Stories'], allEv: ['כל הלידות והפטירות', 'All births and deaths'], close: ['סגירה', 'Close'], show: ['הצגה בעץ', 'Show in the tree'], how: ['עד כמה זה בטוח', 'How sure is this'], fam: ['משפחה', 'Family'], noParents: ['ההורים לא ידועים.', 'Parents unknown.'], sibs: ['אחים ואחיות', 'Brothers and sisters'], papers: ['מסמכים', 'Documents'], srcs: ['מקורות', 'Sources'], credit: ['קרדיט', 'Credit'], next: ['לדור הבא', 'Next generation'], prev: ['חזרה', 'Back'], done: ['סיום', 'Finish'], zoomIn: ['הגדלה', 'Zoom in'], zoomOut: ['הקטנה', 'Zoom out'], fit: ['הצגת הכול', 'Show everything'], none: ['לא נמצאו תוצאות.', 'Nothing found.'], find: ['שם, מקום או מקצוע', 'A name, place or occupation'], unbranched: ['לא שויך לענף', 'Not linked to a branch'], noMap: ['קווי המתאר של המפה לא נטענו. המקומות עצמם מוצגים.', 'The map outline did not load. The places are still shown.']
};

const DIM = {"22078":[622,1000],"22079":[656,1000],"22080":[1000,992],"22081":[1000,923],"22082":[700,1000],"22083":[612,1000],"22091":[731,1000],"22092":[694,1000],"22088b":[632,1000],"22087b":[705,1000],"22086b":[695,1000],"22089b":[621,1000],"22089a":[629,1000],"22090b":[695,1000],"22085b":[661,1000],"22084b":[656,1000],"22093b":[668,1000]};
