import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Lang = "en" | "hi" | "gu";
export const langs: { code: Lang; label: string }[] = [{ code: "en", label: "English" }, { code: "hi", label: "हिन्दी" }, { code: "gu", label: "ગુજરાતી" }];
type Copy = { title: string; description: string; body: string[] };
export type Post = { slug: string; date: string; tag: string; copy: Record<Lang, Copy> };

export const posts: Post[] = [
  {
    slug: "karva-chauth-2026-moonrise-puja-vidhi", date: "2026-10-29", tag: "Karva Chauth",
    copy: {
      en: { title: "Karva Chauth 2026: moonrise time, puja vidhi and sargi", description: "Karva Chauth falls on 29 October 2026. Learn the sargi timing, evening puja steps and how to check moonrise in your own city.", body: ["Karva Chauth is observed on Kartik Krishna Chaturthi, which falls on Thursday, 29 October 2026. Married women keep a nirjala fast from sunrise to moonrise for the long life and wellbeing of their husbands.", "Sargi is eaten before sunrise, usually between 4:30 and 5:30 AM. In the evening, the Karva Chauth katha is heard during the Pradosh period, followed by puja of Goddess Parvati, Lord Shiva, Ganesha and Kartikeya with a karva (clay pot) filled with water.", "The fast is broken after offering arghya to the Moon. Moonrise differs by city by up to 30–40 minutes, so use the Navgrah Orbit festival calendar — it calculates moonrise for your location and can remind you one hour before."] },
      hi: { title: "करवा चौथ 2026: चंद्रोदय समय, पूजा विधि और सरगी", description: "करवा चौथ 29 अक्टूबर 2026 को है। सरगी का समय, शाम की पूजा विधि और अपने शहर का चंद्रोदय जानें।", body: ["करवा चौथ कार्तिक कृष्ण चतुर्थी को मनाया जाता है, जो गुरुवार, 29 अक्टूबर 2026 को है। सुहागिन महिलाएं पति की दीर्घायु के लिए सूर्योदय से चंद्रोदय तक निर्जला व्रत रखती हैं।", "सरगी सूर्योदय से पहले, सामान्यतः सुबह 4:30 से 5:30 के बीच ली जाती है। शाम को प्रदोष काल में करवा चौथ कथा सुनकर माता पार्वती, भगवान शिव, गणेश और कार्तिकेय की पूजा जल से भरे करवे के साथ की जाती है।", "चंद्रमा को अर्घ्य देकर व्रत खोला जाता है। हर शहर में चंद्रोदय 30–40 मिनट तक अलग हो सकता है, इसलिए नवग्रह ऑर्बिट का कैलेंडर आपके स्थान का चंद्रोदय बताता है और एक घंटे पहले याद दिलाता है।"] },
      gu: { title: "કરવા ચોથ 2026: ચંદ્રોદય સમય, પૂજા વિધિ અને સરગી", description: "કરવા ચોથ 29 ઓક્ટોબર 2026 ના રોજ છે. સરગીનો સમય, સાંજની પૂજા વિધિ અને તમારા શહેરનો ચંદ્રોદય જાણો.", body: ["કરવા ચોથ કારતક વદ ચોથના દિવસે ઉજવાય છે, જે ગુરુવાર, 29 ઓક્ટોબર 2026 ના રોજ છે. સુહાગણ સ્ત્રીઓ પતિના દીર્ઘાયુ માટે સૂર્યોદયથી ચંદ્રોદય સુધી નિર્જળ વ્રત રાખે છે.", "સરગી સૂર્યોદય પહેલાં, સામાન્ય રીતે સવારે 4:30 થી 5:30 વચ્ચે લેવાય છે. સાંજે પ્રદોષ કાળમાં કથા સાંભળી માતા પાર્વતી, શિવ, ગણેશ અને કાર્તિકેયની પૂજા પાણી ભરેલા કરવા સાથે થાય છે.", "ચંદ્રને અર્ઘ્ય આપી વ્રત છોડાય છે. દરેક શહેરમાં ચંદ્રોદય અલગ હોય છે, તેથી નવગ્રહ ઓર્બિટનું કેલેન્ડર તમારા સ્થાનનો ચંદ્રોદય બતાવે છે અને એક કલાક પહેલાં યાદ અપાવે છે."] },
    },
  },
  {
    slug: "dhanteras-2026-puja-muhurat-what-to-buy", date: "2026-11-06", tag: "Dhanteras",
    copy: {
      en: { title: "Dhanteras 2026: puja muhurat, Yama deepam and what to buy", description: "Dhanteras is on 6 November 2026. Pradosh kaal puja timing, Yama deepdaan and auspicious purchases explained.", body: ["Dhanteras, or Dhantrayodashi, begins the five days of Diwali. In 2026 it falls on Friday, 6 November. Lord Dhanvantari, the divine physician, Kubera and Goddess Lakshmi are worshipped in the evening Pradosh kaal, approximately 6:00–7:30 PM in most Indian cities.", "Light a four-faced Yama deepam facing south at the entrance after sunset to protect the family. Buying gold, silver, brass utensils, a new broom or dhaniya (coriander seeds) is traditionally considered auspicious.", "Avoid purchases during Rahu Kaal. Check your local Rahu Kaal and Pradosh timings in the Pandit's daily desk and add the muhurat to your phone's calendar with a reminder."] },
      hi: { title: "धनतेरस 2026: पूजा मुहूर्त, यम दीपक और क्या खरीदें", description: "धनतेरस 6 नवंबर 2026 को है। प्रदोष काल पूजा, यम दीपदान और शुभ खरीदारी की जानकारी।", body: ["धनतेरस या धनत्रयोदशी से दीपावली के पांच दिन शुरू होते हैं। 2026 में यह शुक्रवार, 6 नवंबर को है। शाम के प्रदोष काल (लगभग 6:00–7:30 बजे) में भगवान धन्वंतरि, कुबेर और माता लक्ष्मी की पूजा होती है।", "सूर्यास्त के बाद मुख्य द्वार पर दक्षिण दिशा की ओर चौमुखा यम दीपक जलाएं। सोना, चांदी, पीतल के बर्तन, नई झाड़ू या धनिया खरीदना शुभ माना जाता है।", "राहु काल में खरीदारी से बचें। पंडित डेस्क में अपने शहर का राहु काल और प्रदोष समय देखें और रिमाइंडर के साथ कैलेंडर में जोड़ें।"] },
      gu: { title: "ધનતેરસ 2026: પૂજા મુહૂર્ત, યમ દીપ અને શું ખરીદવું", description: "ધનતેરસ 6 નવેમ્બર 2026 ના રોજ છે. પ્રદોષ કાળ પૂજા, યમ દીપદાન અને શુભ ખરીદી.", body: ["ધનતેરસથી દિવાળીના પાંચ દિવસ શરૂ થાય છે. 2026 માં તે શુક્રવાર, 6 નવેમ્બરે છે. સાંજે પ્રદોષ કાળ (આશરે 6:00–7:30) માં ધન્વંતરિ, કુબેર અને લક્ષ્મીજીની પૂજા થાય છે.", "સૂર્યાસ્ત પછી મુખ્ય દ્વારે દક્ષિણ તરફ ચારમુખી યમ દીવો કરો. સોનું, ચાંદી, પિત્તળના વાસણ, નવી સાવરણી કે ધાણા ખરીદવા શુભ ગણાય છે.", "રાહુ કાળમાં ખરીદી ટાળો. પંડિત ડેસ્કમાં તમારા શહેરનો રાહુ કાળ જુઓ અને રિમાઇન્ડર સાથે કેલેન્ડરમાં ઉમેરો."] },
    },
  },
  {
    slug: "diwali-2026-lakshmi-puja-muhurat-vidhi", date: "2026-11-08", tag: "Diwali",
    copy: {
      en: { title: "Diwali 2026: Lakshmi Puja muhurat and step-by-step vidhi", description: "Diwali Lakshmi Puja is on 8 November 2026. Pradosh kaal and Sthir Lagna timing, samagri list and puja steps.", body: ["Diwali Lakshmi Puja is performed on Kartik Amavasya, Sunday, 8 November 2026. The most auspicious window is Pradosh kaal combined with Vrishabha (a fixed, Sthir lagna), approximately 5:55–7:50 PM in North India — local times vary.", "Samagri: a red cloth on a chowki, Lakshmi–Ganesh idols, kalash with mango leaves, coins, rice, kumkum, flowers, lotus, sweets, 11 or 21 diyas and khil-batashe.", "Steps: purify the space, invoke Ganesha first, establish the kalash, perform Lakshmi shodashopachara puja, recite Shri Suktam, offer aarti and light diyas throughout the home. Bhaishree can perform the complete Diwali Pooja for your family."] },
      hi: { title: "दीपावली 2026: लक्ष्मी पूजा मुहूर्त और विधि", description: "दीपावली लक्ष्मी पूजा 8 नवंबर 2026 को है। प्रदोष काल, स्थिर लग्न, सामग्री और पूजा विधि।", body: ["लक्ष्मी पूजा कार्तिक अमावस्या, रविवार, 8 नवंबर 2026 को होगी। प्रदोष काल और वृषभ स्थिर लग्न का समय सबसे शुभ है, उत्तर भारत में लगभग शाम 5:55 से 7:50 बजे तक — स्थान अनुसार समय बदलता है।", "सामग्री: चौकी पर लाल वस्त्र, लक्ष्मी-गणेश प्रतिमा, आम के पत्तों वाला कलश, सिक्के, अक्षत, कुमकुम, कमल, मिठाई, 11 या 21 दीपक और खील-बताशे।", "विधि: स्थान शुद्ध करें, पहले गणेश पूजन, कलश स्थापना, लक्ष्मी षोडशोपचार पूजा, श्री सूक्त पाठ, आरती और पूरे घर में दीप जलाएं। भाईश्री आपके परिवार के लिए संपूर्ण दीपावली पूजा करा सकते हैं।"] },
      gu: { title: "દિવાળી 2026: લક્ષ્મી પૂજા મુહૂર્ત અને વિધિ", description: "દિવાળી લક્ષ્મી પૂજા 8 નવેમ્બર 2026 ના રોજ. પ્રદોષ કાળ, સ્થિર લગ્ન, સામગ્રી અને વિધિ.", body: ["લક્ષ્મી પૂજા આસો અમાસ, રવિવાર, 8 નવેમ્બર 2026 ના રોજ થશે. પ્રદોષ કાળ અને વૃષભ સ્થિર લગ્નનો સમય સૌથી શુભ છે, આશરે સાંજે 5:55 થી 7:50 — સ્થાન મુજબ સમય બદલાય છે.", "સામગ્રી: બાજઠ પર લાલ કપડું, લક્ષ્મી-ગણેશ મૂર્તિ, આંબાના પાન સાથે કળશ, સિક્કા, ચોખા, કંકુ, કમળ, મીઠાઈ અને 11 કે 21 દીવા.", "વિધિ: સ્થાન શુદ્ધ કરો, પહેલાં ગણેશ પૂજન, કળશ સ્થાપના, લક્ષ્મી ષોડશોપચાર પૂજા, શ્રી સૂક્ત પાઠ, આરતી અને આખા ઘરમાં દીવા. ભાઈશ્રી તમારા પરિવાર માટે સંપૂર્ણ દિવાળી પૂજા કરાવી શકે છે."] },
    },
  },
  {
    slug: "chhath-puja-2026-arghya-time", date: "2026-11-15", tag: "Chhath",
    copy: {
      en: { title: "Chhath Puja 2026: Sandhya and Usha arghya timings", description: "Chhath Puja 2026 runs 13–16 November. The four days, rituals and how to find sunrise and sunset arghya time locally.", body: ["Chhath is a four-day worship of Surya Dev and Chhathi Maiya: Nahay Khay (13 Nov), Kharna (14 Nov), Sandhya Arghya (15 Nov) and Usha Arghya (16 Nov 2026).", "Arghya is offered to the setting Sun on the third evening and to the rising Sun on the final morning, standing in water with a soop of thekua, fruits and sugarcane.", "Because arghya depends on exact sunset and sunrise, open the muhurat page — it shows sunrise and sunset for your current location."] },
      hi: { title: "छठ पूजा 2026: संध्या और उषा अर्घ्य का समय", description: "छठ पूजा 2026 13–16 नवंबर तक। चारों दिन, अनुष्ठान और अपने स्थान का अर्घ्य समय।", body: ["छठ सूर्य देव और छठी मैया की चार दिवसीय उपासना है: नहाय खाय (13 नवं), खरना (14 नवं), संध्या अर्घ्य (15 नवं) और उषा अर्घ्य (16 नवं 2026)।", "तीसरे दिन डूबते सूर्य को और अंतिम सुबह उगते सूर्य को जल में खड़े होकर ठेकुआ, फल और गन्ने से सजे सूप के साथ अर्घ्य दिया जाता है।", "अर्घ्य सटीक सूर्यास्त और सूर्योदय पर निर्भर है, इसलिए मुहूर्त पेज पर अपने स्थान का समय देखें।"] },
      gu: { title: "છઠ પૂજા 2026: સંધ્યા અને ઉષા અર્ઘ્ય સમય", description: "છઠ પૂજા 2026 13–16 નવેમ્બર. ચાર દિવસ, વિધિ અને તમારા સ્થાનનો અર્ઘ્ય સમય.", body: ["છઠ એ સૂર્ય દેવ અને છઠી મૈયાની ચાર દિવસની ઉપાસના છે: નહાય ખાય (13), ખરના (14), સંધ્યા અર્ઘ્ય (15) અને ઉષા અર્ઘ્ય (16 નવેમ્બર 2026).", "ત્રીજા દિવસે આથમતા સૂર્યને અને છેલ્લી સવારે ઊગતા સૂર્યને પાણીમાં ઊભા રહી અર્ઘ્ય અપાય છે.", "અર્ઘ્ય ચોક્કસ સૂર્યાસ્ત-સૂર્યોદય પર આધારિત છે, તેથી મુહૂર્ત પેજ પર તમારા સ્થાનનો સમય જુઓ."] },
    },
  },
];

export const readLang = (v: unknown): Lang => (v === "hi" || v === "gu" ? v : "en");
const fmtDate = (d: string, l: Lang) => new Date(d + "T12:00:00+05:30").toLocaleDateString(l === "en" ? "en-IN" : `${l}-IN`, { day: "numeric", month: "long", year: "numeric" });

function LangSwitch({ lang, to, slug }: { lang: Lang; to: "/blog" | "/blog/$slug"; slug?: string }) {
  return <div className="orbit-topic-tabs" role="group" aria-label="Language">{langs.map(l => <Button key={l.code} variant="celestial" asChild className={l.code === lang ? "orbit-selected" : ""}><Link to={to} params={slug ? { slug } : undefined as never} search={{ lang: l.code }} aria-current={l.code === lang}>{l.label}</Link></Button>)}</div>;
}

export function BlogTeaser() {
  return <section className="orbit-section" aria-labelledby="blog-teaser-title">
    <div className="orbit-section-title"><div><span className="eyebrow">FESTIVAL GUIDES · BLOG</span><h2 id="blog-teaser-title">Upcoming pooja & vrat guides</h2></div><Button variant="link" asChild><Link to="/blog" search={{ lang: "en" }}>All articles <ArrowRight /></Link></Button></div>
    <div className="blog-grid">{posts.slice(0, 3).map(p => <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} search={{ lang: "en" }} className="blog-card"><span className="eyebrow">{p.tag}</span><strong>{p.copy.en.title}</strong><small><CalendarDays aria-hidden="true" />{fmtDate(p.date, "en")}</small></Link>)}</div>
    <div className="free-more"><Button variant="celestial" asChild><Link to="/blog" search={{ lang: "en" }}>View all guides <ArrowRight /></Link></Button></div>
  </section>;
}

export function BlogList({ lang }: { lang: Lang }) {
  return <div className="orbit-detail"><header className="orbit-detail-intro"><span className="eyebrow">NAVGRAH ORBIT BLOG</span><h1>{lang === "hi" ? "त्योहार, पूजा और मुहूर्त गाइड" : lang === "gu" ? "તહેવાર, પૂજા અને મુહૂર્ત માર્ગદર્શિકા" : "Festival, pooja & muhurat guides"}</h1><p>Hindi · English · Gujarati</p></header>
    <LangSwitch lang={lang} to="/blog" />
    <div className="blog-grid">{posts.map(p => <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} search={{ lang }} className="blog-card"><span className="eyebrow">{p.tag}</span><strong lang={lang}>{p.copy[lang].title}</strong><p lang={lang}>{p.copy[lang].description}</p><small><CalendarDays aria-hidden="true" />{fmtDate(p.date, lang)}</small></Link>)}</div>
  </div>;
}

export function BlogArticle({ post, lang }: { post: Post; lang: Lang; onBook?: () => void }) {
  const c = post.copy[lang];
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.description, datePublished: post.date, inLanguage: lang, author: { "@type": "Person", name: "Shastri Shri Manojbhai Shukal (Bhaishree)" } };
  return <article className="orbit-detail blog-article" lang={lang}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <header className="orbit-detail-intro"><span className="eyebrow">{post.tag} · {fmtDate(post.date, lang)}</span><h1>{c.title}</h1><p>{c.description}</p></header>
    <LangSwitch lang={lang} to="/blog/$slug" slug={post.slug} />
    {c.body.map((b, i) => <p key={i}>{b}</p>)}
    <section className="blog-tips" aria-labelledby="tips-title"><h2 id="tips-title">{tipHeading[lang]}</h2><ol>{[...(postTips[post.slug] ?? []), ...commonTips].map(([t, d]) => <li key={t}><strong>{t}</strong><p>{d}</p></li>)}</ol></section>
    <div className="fest-actions"><Button variant="celestial" asChild><Link to="/calendar">Hindu calendar</Link></Button><Button variant="celestial" asChild><Link to="/muhurat">Today's muhurat</Link></Button></div>
    <p className="orbit-caption">Timings are approximate traditional guidance; confirm local muhurat before the ritual.</p>
  </article>;
}

const tipHeading: Record<Lang, string> = { en: "Top tips for a meaningful pooja", hi: "पूजा के लिए मुख्य सुझाव (Top tips)", gu: "પૂજા માટે મુખ્ય સૂચનો (Top tips)" };
const commonTips: [string, string][] = [
  ["Sankalp before you begin", "Sit facing east or north, take water in the right palm and state your name, gotra, place, date and the purpose of the pooja. A clear sankalp gives the ritual its direction."],
  ["Purity of space and self", "Bathe, wear clean (ideally unstitched or fresh) clothes, sweep and sprinkle Gangajal on the pooja area. Keep footwear, leather and phones away from the altar."],
  ["Ganesha first, always", "Begin every pooja with Ganesh vandana and a small offering to remove obstacles, then invoke the main deity. Close with aarti, pradakshina and a kshama prarthana for any mistakes."],
  ["Respect the muhurat and Rahu Kaal", "Start the main puja inside the auspicious window and avoid starting during Rahu Kaal. Times shift by city, so check sunrise, sunset and moonrise for your own location."],
  ["Offer with intention, not excess", "Fresh flowers, pure ghee diyas, clean water and simple homemade naivedya are more traditional than costly items. Do not reuse wilted flowers or offer broken rice (akshat must be whole)."],
];
const postTips: Record<string, [string, string][]> = {
  "karva-chauth-2026-moonrise-puja-vidhi": [
    ["Plan the sargi well", "Eat fruits, dry fruits, coconut water and light sweets before sunrise. Avoid very salty or fried food — it makes the nirjala fast harder."],
    ["Prepare the karva and thali early", "Fill the karva with water, keep a sieve (chhalni), diya, roli, rice, sweets and the katha book ready before Pradosh kaal so you are not rushed."],
    ["Arghya at local moonrise", "Look at the Moon through the chhalni, offer arghya with water mixed with a little milk and rice, then see your husband's face and break the fast with water from his hands."],
  ],
  "dhanteras-2026-puja-muhurat-what-to-buy": [
    ["Clean before you buy", "Clean the entrance and kitchen in the morning; Lakshmi is welcomed into a tidy, lit home."],
    ["Yama deepam facing south", "After sunset, light a four-wick mustard-oil diya facing south outside the main door for the protection of the family."],
    ["Buy in a good window", "Prefer purchases in the Pradosh kaal or Sthir lagna; avoid Rahu Kaal. Even a small silver coin, brass vessel, broom or whole coriander is enough."],
  ],
  "diwali-2026-lakshmi-puja-muhurat-vidhi": [
    ["Set the chowki correctly", "Place the chowki in the north-east or north, with Ganesha on the left of Lakshmi (from your view) and the kalash on the right."],
    ["Recite Shri Suktam with care", "Chant slowly; quality matters more than speed. If unsure, play a recitation and offer flowers at each verse."],
    ["Keep one diya burning all night", "Keep the akhand ghee diya near the altar safely through the night and leave the main door slightly open for Lakshmi's arrival."],
  ],
  "chhath-puja-2026-arghya-time": [
    ["Keep the prasad pure", "Thekua and other prasad are made in a cleaned kitchen with new or dedicated utensils, without onion or garlic."],
    ["Reach the ghat before sunset", "Stand in water facing the Sun and offer arghya from the soop as the Sun touches the horizon; local sunset time matters."],
    ["Usha arghya completes the vrat", "The next morning offer arghya to the rising Sun, then break the 36-hour fast with prasad and ginger water."],
  ],
};
