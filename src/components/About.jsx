import { useEffect, useRef, useState } from "react";

/* About Us page. All styles live in this file, so this one file is enough. */

/* Demo photos. To use your own, replace the links (or use `${import.meta.env.BASE_URL}images/your-file.jpg`) */
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=70`;
const HERO = u("photo-1469854523086-cc02fe5d8800");

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&display=swap");

.ab{--tp:#b98a45;--tp-d:#9a6f2f;--tp-l:#e3d6bf;--gl:#ecd29b;--cr:#f4ede1;--card:#f1e8d8;--ink:#2b2218;--mut:#7a6e5f;
  background:var(--cr);color:var(--ink);overflow:hidden}
.ab-wrap{width:100%;max-width:1180px;margin:0 auto;padding:0 24px}
.ab-serif{font-family:"Cormorant Garamond",Georgia,serif;font-weight:300;letter-spacing:-.01em;line-height:.95}
.ab-eyebrow{display:block;margin-bottom:14px;color:var(--tp-d);font:700 11.5px Inter,sans-serif;letter-spacing:.24em;text-transform:uppercase}

/* pills */
.ab-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 26px;border:none;border-radius:99px;background:#fff;color:var(--ink);
  font:500 14px Inter,sans-serif;text-decoration:none;cursor:pointer;box-shadow:0 10px 24px -14px rgba(43,34,24,.5);transition:transform .25s,background .25s,color .25s}
.ab-pill:hover{transform:translateY(-2px);background:var(--ink);color:#fff}
.ab-pill.dark{background:var(--ink);color:#fff}
.ab-pill.dark:hover{background:var(--tp-d)}

/* hero */
.ab-hero{padding:70px 0 40px}
.ab-hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:36px;align-items:stretch}
.ab-title{position:relative;padding-bottom:26px;border-bottom:1px solid var(--tp-l)}
.ab-title h1{margin:0;font-size:clamp(64px,10.5vw,138px)}
.ab-tag{position:absolute;right:8%;top:8px;padding:4px 12px;border:1px solid var(--ink);border-radius:99px;font:600 10px Inter,sans-serif;letter-spacing:.2em}
.ab-title p{margin:26px 0 0;max-width:470px;color:var(--mut);font-size:17px;line-height:1.75}
.ab-hero-img{position:relative;min-height:420px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;overflow:hidden;
  padding:26px;border-radius:30px;background:linear-gradient(135deg,#6b5232,var(--tp))}
.ab-hero-img .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:ab-zoom 18s ease-in-out infinite alternate}
@keyframes ab-zoom{to{transform:scale(1.1)}}
.ab-hero-img::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(43,34,24,.15),rgba(43,34,24,.5))}
.ab-hero-img > *:not(.bg){position:relative;z-index:2}
.ab-hero-img{justify-content:flex-end}
.ab-glass{position:relative;overflow:hidden;width:100%;padding:26px 24px 24px;border-radius:24px;text-align:center;color:#fff;
  background:linear-gradient(145deg,rgba(255,255,255,.32),rgba(255,255,255,.1) 45%,rgba(185,138,69,.38));
  border:1px solid rgba(255,255,255,.45);
  -webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);
  box-shadow:0 24px 50px -20px rgba(20,12,4,.65),inset 0 1px 0 rgba(255,255,255,.6),inset 0 -1px 0 rgba(255,255,255,.12);
  animation:ab-float 6s ease-in-out infinite}
.ab-glass::before{content:"";position:absolute;top:-40%;left:-60%;width:40%;height:180%;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:rotate(18deg);animation:ab-shine 5s ease-in-out infinite}
@keyframes ab-shine{0%,60%{left:-60%}100%{left:130%}}
.ab-glass .ab-pill{margin-bottom:16px;padding:10px 24px;font-size:13px}
.ab-glass p{margin:0;font-size:14.5px;line-height:1.7;text-shadow:0 1px 8px rgba(20,12,4,.35)}
@keyframes ab-float{50%{transform:translateY(-8px)}}

/* stats + about */
.ab-mid{padding:30px 0 80px}
.ab-mid-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:44px;align-items:center}
.ab-stats{display:grid;gap:18px}
.ab-stat{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px 20px;border-radius:24px;background:var(--tp);color:#fff;text-align:center;
  transition:transform .35s cubic-bezier(.2,.7,.2,1),background .3s}
.ab-stat:hover{transform:translateY(-5px);background:var(--tp-d)}
.ab-stat b{font:300 62px/1 "Cormorant Garamond",Georgia,serif}
.ab-stat span{margin-top:8px;font:400 13px Inter,sans-serif;opacity:.92}
.ab-about h2{margin:0 0 22px;font-size:clamp(70px,10vw,124px)}
.ab-about p{margin:0 0 16px;max-width:520px;color:var(--mut);font-size:16.5px;line-height:1.8}
.ab-about hr{margin:30px 0 0;max-width:520px;border:0;border-top:1px solid var(--tp-l)}

/* fleet carousel */
.ab-fleet{position:relative;padding:70px 0 60px;border-radius:56px 56px 0 0;background:var(--tp);color:#fff;text-align:center}
.ab-fleet h2{margin:0 0 40px;font-size:clamp(58px,9vw,110px)}
.ab-car{position:relative}
.ab-track{display:flex;align-items:center;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:20px 24px 28px;scrollbar-width:none;scroll-behavior:smooth}
.ab-track::-webkit-scrollbar{display:none}
.ab-slot{flex:none;scroll-snap-align:center;animation:ab-bob 5s ease-in-out infinite}
.ab-slot:nth-child(even){animation-delay:-2.5s}
.ab-slot:nth-child(3n){animation-delay:-1.2s}
@keyframes ab-bob{50%{transform:translateY(-10px)}}
.ab-car:hover .ab-slot{animation-play-state:paused}
.ab-arch{position:relative;width:230px;height:340px;overflow:hidden;border-radius:115px 115px 28px 28px;
  background:linear-gradient(135deg,var(--tp-d),#6b5232);box-shadow:0 26px 40px -24px rgba(43,34,24,.7);
  transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s}
.ab-slot:nth-child(even) .ab-arch{height:380px;border-radius:28px 28px 115px 115px}
.ab-arch:hover{transform:translateY(-10px) scale(1.03);box-shadow:0 34px 46px -22px rgba(43,34,24,.8)}
.ab-arch img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s}
.ab-arch:hover img{transform:scale(1.12)}
.ab-arch::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(30,22,14,.78))}
.ab-arch span{position:absolute;left:0;right:0;bottom:20px;z-index:1;font:300 25px/1.1 "Cormorant Garamond",Georgia,serif}
.ab-arrow{position:absolute;top:50%;z-index:2;display:grid;place-items:center;width:44px;height:44px;margin-top:-22px;border:none;border-radius:50%;
  background:#fff;color:var(--ink);font-size:20px;cursor:pointer;box-shadow:0 10px 20px -10px rgba(0,0,0,.5);transition:transform .2s,background .2s,color .2s}
.ab-arrow:hover{transform:scale(1.12);background:var(--ink);color:#fff}
.ab-arrow.l{left:14px}
.ab-arrow.r{right:14px}
.ab-dots{display:flex;justify-content:center;gap:10px;margin-top:8px}
.ab-dot{width:10px;height:10px;padding:0;border:none;border-radius:99px;background:rgba(255,255,255,.4);cursor:pointer;transition:width .35s,background .35s}
.ab-dot.on{width:34px;background:#fff}
.ab-fleet .ab-pill{margin-top:26px}

/* purpose */
.ab-purpose{padding:90px 0 40px}
.ab-head{text-align:center;margin-bottom:44px}
.ab-head h2{margin:0;font-size:clamp(46px,6.5vw,80px)}
.ab-p-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.ab-p-card{position:relative;overflow:hidden;padding:44px 30px 32px;border-radius:26px;background:var(--tp);color:#fff;transition:transform .35s cubic-bezier(.2,.7,.2,1),background .3s}
.ab-p-card:hover{transform:translateY(-6px);background:var(--tp-d)}
.ab-p-card .n{position:absolute;top:8px;right:22px;font:italic 300 70px/1 "Cormorant Garamond",Georgia,serif;opacity:.3}
.ab-p-card h3{position:relative;margin:0 0 12px;font:400 30px/1.1 "Cormorant Garamond",Georgia,serif}
.ab-p-card p{position:relative;margin:0;font-size:14.5px;line-height:1.75;opacity:.95}

/* values */
.ab-values{padding:50px 0 90px}
.ab-v-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.ab-v-card{padding:30px 24px;border:1px solid var(--tp-l);border-radius:24px;background:var(--card);transition:transform .3s,border-color .3s}
.ab-v-card:hover{transform:translateY(-5px);border-color:var(--tp-d)}
.ab-v-icon{display:grid;place-items:center;width:52px;height:52px;margin-bottom:18px;border:1.5px solid var(--tp-d);border-radius:50%;color:var(--tp-d);transition:transform .5s}
.ab-v-card:hover .ab-v-icon{transform:rotate(12deg) scale(1.08)}
.ab-v-icon svg{width:24px;height:24px}
.ab-v-card h3{margin:0 0 8px;font:400 25px/1.1 "Cormorant Garamond",Georgia,serif}
.ab-v-card p{margin:0;color:var(--mut);font-size:14.5px;line-height:1.7}

/* cta */
.ab-cta{padding:90px 0;text-align:center;background:var(--tp-l)}
.ab-cta h2{margin:0;font-size:clamp(46px,7vw,92px)}
.ab-cta p{margin:20px auto 30px;max-width:46ch;color:var(--ink);opacity:.8;font-size:17px;line-height:1.7}
.ab-cta .row{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}

@media (max-width:900px){
  .ab-hero-grid,.ab-mid-grid{grid-template-columns:1fr}
  .ab-hero-img{min-height:340px}
  .ab-stats{grid-template-columns:repeat(3,1fr)}
  .ab-p-grid{grid-template-columns:1fr}
  .ab-v-grid{grid-template-columns:repeat(2,1fr)}
}
@media (max-width:600px){
  .ab-hero{padding:44px 0 20px}
  .ab-stats{grid-template-columns:1fr}
  .ab-stat b{font-size:54px}
  .ab-mid{padding-bottom:50px}
  .ab-fleet{padding:50px 0 44px;border-radius:40px 40px 0 0}
  .ab-arch{width:200px;height:310px}
  .ab-slot:nth-child(even) .ab-arch{height:340px}
  .ab-arrow{display:none}
  .ab-v-grid{grid-template-columns:1fr}
  .ab-purpose{padding-top:60px}
  .ab-cta{padding:60px 0}
}
@media (prefers-reduced-motion:reduce){
  .ab-slot,.ab-glass,.ab-hero-img .bg{animation:none}
}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const ICONS = {
  shield: svg(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>),
  card: svg(<><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>),
  clock: svg(<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>),
  pin: svg(<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>),
};

/* Sample numbers, change them to your real ones: [number, suffix, label] */
const STATS = [
  [10, "+", "years of experience"],
  [5000, "+", "trips completed"],
  [50, "+", "vehicles and partners"],
];

/* Demo fleet photos, replace the `img` links with your own when ready */
const FLEET = [
  ["Luxury Bus", u("photo-1544620347-c4fd4a3d5957")],
  ["Tempo Traveller", u("photo-1464219789935-c2d9d9aba644")],
  ["Premium Cars", u("photo-1494976388531-d1058494cdd8")],
  ["Mini Bus", u("photo-1570125909232-eb263c188f7e")],
  ["Force Urbania", u("photo-1533473359331-0135ef1b58bf")],
];

const PURPOSE = [
  ["Our mission", "To make every journey safe, comfortable and honestly priced, whether it is a ten-minute airport run or a ten-day tour."],
  ["Our vision", "To be the travel partner people in Nagpur and beyond call first, because they know the trip will simply go well."],
  ["Our promise", "Clear written fares, verified drivers, clean vehicles and a real person to talk to at any hour."],
];

const VALUES = [
  ["shield", "Safety first", "Verified drivers, serviced vehicles and careful routes on every trip."],
  ["card", "Honest pricing", "Fares are agreed in writing before you travel, with no surprises."],
  ["clock", "Always on time", "Punctual pick-ups and a trip desk that keeps track of your plan."],
  ["pin", "Local knowledge", "We know the roads, the stops and the seasons from Pench to Shirdi."],
];

const hide = (e) => {
  e.currentTarget.style.display = "none";
};

/* Number that counts up when it scrolls into view */
function Counter({ to, suffix }) {
  const el = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    let raf;
    const run = () => {
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!("IntersectionObserver" in window)) {
      setN(to);
      return;
    }
    const io = new IntersectionObserver(
      ([x]) => {
        if (x.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <b ref={el}>{n}{suffix}</b>;
}

export default function About() {
  const ref = useRef(null);
  const track = useRef(null);
  const [paused, setPaused] = useState(false);
  const [dot, setDot] = useState(0);

  // Fade the cards in when they scroll into view
  useEffect(() => {
    const els = ref.current ? ref.current.querySelectorAll(".rv") : [];
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("on"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("on");
            io.unobserve(x.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const step = () => {
    const t = track.current;
    const card = t && t.querySelector(".ab-slot");
    return card ? card.offsetWidth + 20 : 250;
  };

  const slide = (dir) => {
    const t = track.current;
    if (!t) return;
    const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    if (dir > 0 && atEnd) t.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && t.scrollLeft <= 4) t.scrollTo({ left: t.scrollWidth, behavior: "smooth" });
    else t.scrollBy({ left: dir * step(), behavior: "smooth" });
  };

  // Auto-play, stops while the mouse or finger is on the carousel
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => slide(1), 3200);
    return () => clearInterval(t);
  }, [paused]);

  // Keep the dots in sync with the scroll position
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    setDot(Math.round(t.scrollLeft / step()));
  };

  return (
    <main id="about-top" className="ab" ref={ref}>
      <style>{CSS}</style>

      {/* HERO */}
      <section className="ab-hero">
        <div className="ab-wrap ab-hero-grid">
          <div className="ab-title">
            <h1 className="ab-serif in d1">
              Holy Tours
              <br />
              &amp; Travels
            </h1>
            <span className="ab-tag">NAGPUR</span>
            <p className="in d2">
              A Nagpur-based travel partner for car rentals, group transport and holiday packages. We keep
              fares clear, vehicles clean and drivers dependable, so you can focus on the journey.
            </p>
          </div>

          <div className="ab-hero-img in d2">
            <img className="bg" src={HERO} alt="" onError={hide} />
                        <div className="ab-glass">
              <a href="/#enquiry" className="ab-pill">Get your quote</a>
              <p>
                We work with families, companies and event organisers, from airport transfers and weddings to
                multi-day tours across Central India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS + ABOUT */}
      <section className="ab-mid">
        <div className="ab-wrap ab-mid-grid">
          <div className="ab-stats">
            {STATS.map(([num, suffix, label], i) => (
              <div key={label} className="ab-stat rv" style={{ transitionDelay: `${i * 0.1}s` }}>
                <Counter to={num} suffix={suffix} />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="ab-about rv" style={{ transitionDelay: ".12s" }}>
            <h2 className="ab-serif">About</h2>
            <p>
              What began as a small car rental service in Nagpur has grown into a full travel partner. We
              don&apos;t sell one-size-fits-all trips. We listen to your plans, your group and your budget,
              and arrange the journey around them.
            </p>
            <p>
              Today we offer cars, vans, buses and curated holiday packages, each backed by a trip desk that
              is always a phone call away.
            </p>
            <hr />
          </div>
        </div>
      </section>

      {/* FLEET CAROUSEL */}
      <section className="ab-fleet">
        <h2 className="ab-serif rv">Our Fleet</h2>

        <div
          className="ab-car rv"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 2500)}
        >
          <button className="ab-arrow l" onClick={() => slide(-1)} aria-label="Previous">‹</button>

          <div className="ab-track" ref={track} onScroll={onScroll}>
            {FLEET.map(([name, img]) => (
              <div key={name} className="ab-slot">
                <div className="ab-arch">
                  <img src={img} alt={name} onError={hide} />
                  <span>{name}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="ab-arrow r" onClick={() => slide(1)} aria-label="Next">›</button>
        </div>

        <div className="ab-dots">
          {FLEET.map(([name], i) => (
            <button
              key={name}
              className={`ab-dot${Math.min(dot, FLEET.length - 1) === i ? " on" : ""}`}
              onClick={() => track.current && track.current.scrollTo({ left: i * step(), behavior: "smooth" })}
              aria-label={`Go to ${name}`}
            />
          ))}
        </div>

        <a href="/fleet" className="ab-pill">See all →</a>
      </section>

      {/* PURPOSE */}
      <section className="ab-purpose">
        <div className="ab-wrap">
          <div className="ab-head rv">
            <span className="ab-eyebrow">Our purpose</span>
            <h2 className="ab-serif">What drives us</h2>
          </div>
          <div className="ab-p-grid">
            {PURPOSE.map(([title, text], i) => (
              <article key={title} className="ab-p-card rv" style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="n" aria-hidden="true">{`0${i + 1}`}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="ab-values">
        <div className="ab-wrap">
          <div className="ab-head rv">
            <span className="ab-eyebrow">Our values</span>
            <h2 className="ab-serif">What we stand for</h2>
          </div>
          <div className="ab-v-grid">
            {VALUES.map(([icon, title, text], i) => (
              <div key={title} className="ab-v-card rv" style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="ab-v-icon">{ICONS[icon]}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ab-cta">
        <div className="ab-wrap">
          <h2 className="ab-serif rv">Let us plan your next journey</h2>
          <p className="rv">Tell us where you want to go and we will take care of the rest.</p>
          <div className="row rv">
            <a className="ab-pill dark" href="/#enquiry">Request a quote</a>
            <a className="ab-pill" href="/fleet">View fleet</a>
          </div>
        </div>
      </section>
    </main>
  );
}