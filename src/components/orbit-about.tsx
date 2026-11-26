import { Play, MessageCircle, Phone, Mail, Star, Globe2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import temple from "@/assets/bhaishree_temple.jpeg.asset.json";

const WA = "https://wa.me/971588759551?text=Hello,%20I%20am%20looking%20for%20an%20astrological%20consultation.";

export const aboutVideos = [
  { id: "Vus4O0OBTos", title: "Dainik Panchang · 26 November 2026" },
  { id: "e-JVyFavqA0", title: "कोई भी माला में मणके क्यों १०८ ही होते है?" },
  { id: "5ur4JQesqrc", title: "Dainik Panchang · 25 November 2026" },
  { id: "bWulOT89cEE", title: "Dainik Panchang · 24 November 2026" },
  { id: "dC_6K6QVU2M", title: "सास बहू के रिश्ते में तनाव क्यों — ज्योतिषीय कारण" },
  { id: "ZV54na4QcG4", title: "Dainik Panchang · 23 November 2026" },
];

const highlights = [
  { n: "01", t: "Over 25 years of experience in Vedic Astrology", d: "Manojbhai interprets your unique birth chart, offering guidance with unparalleled expertise." },
  { n: "02", t: "Personalized Astrological Readings", d: "Readings based on your unique birth chart, providing accurate insights into your life journey." },
  { n: "03", t: "Expert Guidance", d: "Guidance on career, relationships, health and more, empowering you to make well-informed decisions." },
];

const services = [
  { t: "Astro Consultancy", d: "Answers to questions on health, finance, birth, graha and kundali, rooted in the intricate mathematics of Vedic astrology." },
  { t: "Horoscope", d: "Insights into personality, likes and dislikes, love life, career and health — with relationship advice and career predictions." },
  { t: "Vastu Consultancy", d: "Balance the inner space of your home and workplace with scientific Vastu solutions for home and business." },
  { t: "Pooja Services", d: "Satyanarayan Katha, Vastu Shanti, Rudrabhishek, Grah & Navgrah Shanti, Ganpati and Lakshmi Pooja, Navchandi Yagna and marriage — 365 days." },
];

const reviews = [
  { name: "Shraddha Vyawahare", text: "Thank you so much, Guruji, for performing the Satyanarayan Katha at our home. Both our family and guests felt deeply blessed and peaceful. We truly appreciated how you explained the meaning of each mantra." },
  { name: "Deepti Jire", text: "We contacted Bhaishree just a day in advance & he was more than willing & happy to help us. His knowledge is impeccable & his simple yet powerful guidance was clearly understandable." },
  { name: "Kishan Kumar", text: "The reading was insightful, detailed, and remarkably accurate. The guidance was clear, positive, and gave me a better perspective on both my personal and professional life." },
  { name: "Rooma sharma", text: "Simplicity, knowledgeable and spiritually gifted. Bhaiji visited for my house warming pujan which was performed with immense enthusiasm and positive energy — feeling blessed." },
  { name: "Swati Gupta", text: "A guru is like a candle that consumes itself to light the way for others. Your guidance has been my strength, and your teachings my inspiration. Thank you, Guruji." },
];

const countries = ["Dubai", "Oman", "Qatar", "Jordan", "Kenya", "Uganda", "Georgia", "Belgium", "Tanzania", "Ethiopia", "Indonesia", "Singapore", "Malaysia", "Sri Lanka", "Zimbabwe", "New Zealand", "Australia"];

export function AboutContent() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <p className="about-kicker">Shastri Shree Manojbhai Shukal (Bhaishree)</p>
        <h2>Connecting you to the ancient power of the Navagrahas</h2>
        <p>Satisfactory solutions and answers to your problems from a trusted Astrologer, Palmist and Bhagwatacharya in Dubai, UAE.</p>
        <div className="about-actions">
          <Button variant="celestial" asChild><a href={WA} target="_blank" rel="noreferrer"><MessageCircle /> Chat on WhatsApp</a></Button>
          <Button variant="ghost" asChild><a href="tel:+971588759551"><Phone /> Call</a></Button>
        </div>
      </section>

      <section className="orbit-section about-block">
        <h3>About Navgrah Orbit</h3>
        <p>Navgrah Orbit was created at the request of Bhaishree's well-wishers, who felt his knowledge of astrology was meant for all — a common platform where his thoughts are always accessible, even when he is travelling.</p>
        <p>For 25 years, devotees around the world have sought Vedic solutions from Bhaishree. Each Navagraha has positive and negative aspects that shape our lives; Navgrah Orbit helps you make the planets work in your favour and ease their negative effects — and connect with Bhaishree every day.</p>
      </section>

      <section className="orbit-section about-founder">
        <img src={temple.url} alt="Bhaishree Manojbhai Shukal" loading="lazy" />
        <div>
          <h3>About Bhaishree (Founder)</h3>
          <p>Born in Saurashtra, Gujarat, into an Audichya Brahmin family of the Vedic tradition, Bhaishree received his first religious and astrological learning from his grandfather, Guru Shri Dayashankarji Shukal, a great astrologer of his time.</p>
          <p>Raised in Mumbai, where his father Shri Rameshbhai Shukal had become renowned for astrology across India and abroad, he was later sent to Banaras (Kashi) for Vedic studies. By the grace of Lord Kashi Vishwanath, he mastered Shrimad Bhagwat and astrology.</p>
        </div>
      </section>

      <section className="orbit-section about-block">
        <h3><Globe2 aria-hidden="true" /> Global reach</h3>
        <p>For 25 years Bhaishree has travelled across India and abroad, guiding people through occupational, physical, mental, spiritual and economic challenges.</p>
        <div className="about-chips">{countries.map((c) => <span key={c}>{c}</span>)}</div>
      </section>

      <section className="orbit-section">
        <h3 className="about-title">A legacy of spiritual guidance</h3>
        <div className="about-grid">
          {highlights.map((h) => <article key={h.n} className="about-card"><span>{h.n}</span><h4>{h.t}</h4><p>{h.d}</p></article>)}
        </div>
      </section>

      <section className="orbit-section">
        <h3 className="about-title">Words of wisdom — watch now</h3>
        <div className="about-videos">
          {aboutVideos.map((v) => (
            <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="about-video">
              <span className="about-thumb"><img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" /><Play aria-hidden="true" /></span>
              <span className="about-video-title">{v.title}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="orbit-section">
        <h3 className="about-title">Services</h3>
        <div className="about-grid">
          {services.map((s, i) => <article key={s.t} className="about-card"><span>0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></article>)}
        </div>
      </section>

      <section className="orbit-section">
        <h3 className="about-title">Bhakta Abhipray</h3>
        <p className="about-rating"><Star aria-hidden="true" /> Excellent · based on 64 Google reviews</p>
        <div className="about-reviews">
          {reviews.map((r) => <blockquote key={r.name} className="about-card"><Quote aria-hidden="true" /><p>{r.text}</p><cite>{r.name}</cite></blockquote>)}
        </div>
      </section>

      <section className="about-hero about-contact">
        <h3>Get satisfactory answers to all your astrological questions</h3>
        <div className="about-actions">
          <Button variant="celestial" asChild><a href={WA} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></Button>
          <Button variant="ghost" asChild><a href="tel:+971588759551"><Phone /> +971 58 875 9551</a></Button>
          <Button variant="ghost" asChild><a href="mailto:navgrahorbit@gmail.com"><Mail /> Email</a></Button>
        </div>
      </section>
    </div>
  );
}
