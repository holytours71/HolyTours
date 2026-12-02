import { useState } from "react";
import useReveal from "../hooks/useReveal";

/* Services page. All styles live in this file, so this one file is enough. */
const HERO = `${import.meta.env.BASE_URL}images/services-hero.jpg`;

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,700&display=swap");

.svp{--gold:#b98a45;--gold-d:#9a6f2f;--gold-l:#ecd29b;--cream:#f4ede1;--card:#f1e8d8;--text:#2b2218;--mut:#7a6e5f;--ln:#e3d6bf;
  background:var(--cream);color:var(--text)}
.svp h1,.svp h2,.svp h3{font-family:"Playfair Display",Georgia,serif;letter-spacing:-.01em}
.svp-wrap{position:relative;z-index:1;width:100%;max-width:1180px;margin:0 auto;padding:0 24px}
.svp-label{display:block;margin-bottom:12px;color:var(--gold);font:700 12px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase}
.svp h2{margin:0;font-size:clamp(30px,4vw,44px);font-weight:700;line-height:1.15}
.svp h2 span{color:var(--gold)}

/* buttons */
.svp-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:13px 28px;border-radius:99px;background:var(--gold);color:#fff;
  font:600 14.5px Inter,sans-serif;text-decoration:none;transition:background .25s,transform .25s}
.svp-btn:hover{background:var(--gold-d);transform:translateY(-2px)}
.svp-btn span{transition:transform .25s}
.svp-btn:hover span{transform:translateX(4px)}

/* hero with photo */
.svp-hero{position:relative;text-align:center;color:#fff;padding:120px 0 170px;
  background:
    linear-gradient(180deg,rgba(24,16,8,.82) 0%,rgba(24,16,8,.5) 55%,rgba(24,16,8,.3) 100%),
    url("${HERO}") center/cover no-repeat,
    linear-gradient(135deg,#3a2c1b,#6b5232)}
.svp-eyebrow{display:inline-block;margin-bottom:18px;color:var(--gold-l);font:700 12px Inter,sans-serif;letter-spacing:.28em}
.svp-hero h1{margin:0;font-size:clamp(40px,6vw,72px);font-weight:700;line-height:1.08;color:#fff}
.svp-hero h1 span{color:var(--gold-l);font-style:italic}
.svp-hero p{margin:22px auto 30px;max-width:540px;color:#eadfcb;font-size:17.5px;line-height:1.75}

/* quick cards overlapping the hero */
.svp-quick-wrap{position:relative;z-index:3;margin-top:-100px}
.svp-quick{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.svp-qcard{display:block;padding:26px 26px 28px;background:var(--card);border:1px solid var(--ln);border-radius:6px;
  color:inherit;text-decoration:none;box-shadow:0 26px 40px -26px rgba(43,34,24,.45);transition:transform .3s,box-shadow .3s}
.svp-qcard:hover{transform:translateY(-6px);box-shadow:0 32px 44px -24px rgba(43,34,24,.55)}
.svp-qtop{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.svp-qtop svg{width:26px;height:26px;color:var(--gold);flex:none}
.svp-qcard h3{margin:0;font-size:19px;font-weight:700}
.svp-qcard p{margin:0;color:var(--mut);font-size:14px;line-height:1.7}

/* intro */
.svp-main{padding:100px 0 90px;text-align:center}
.svp-main-head p{margin:20px auto 0;max-width:640px;color:var(--mut);font-size:16.5px;line-height:1.85}

/* expanding panels */
.svp-panels{display:flex;gap:18px;height:470px;margin-top:56px;text-align:left}
.svp-panel{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;padding:28px;cursor:pointer;
  background:var(--card);border:1px solid var(--ln);border-radius:10px;box-shadow:0 22px 36px -30px rgba(43,34,24,.5);
  transition:flex .6s cubic-bezier(.2,.7,.2,1),background .5s,color .5s,border-color .4s}
.svp-panel.on{flex:2.6;color:#fff;border-color:transparent;
  background:radial-gradient(500px 260px at 90% 0%,rgba(236,210,155,.2),transparent 70%),linear-gradient(135deg,#1f1810,#33271a 60%,#46351f)}
.svp-panel:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.svp-panel-top{display:flex;justify-content:space-between;align-items:flex-start}
.svp-num{color:var(--gold);opacity:.3;font:italic 700 60px/1 "Playfair Display",Georgia,serif;transition:opacity .4s,color .4s}
.svp-panel.on .svp-num{color:var(--gold-l);opacity:.55}
.svp-icon{display:grid;place-items:center;width:56px;height:56px;border:1.5px solid var(--gold);border-radius:50%;color:var(--gold);
  transition:background .4s,color .4s,border-color .4s}
.svp-panel.on .svp-icon{background:rgba(236,210,155,.14);color:var(--gold-l);border-color:var(--gold-l)}
.svp-icon svg{width:26px;height:26px}
.svp-tag{display:block;margin-bottom:8px;color:var(--gold);font:700 11.5px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.svp-panel.on .svp-tag{color:var(--gold-l)}
.svp-panel h3{margin:0;font-size:26px;font-weight:700;line-height:1.15;letter-spacing:0;white-space:nowrap}
.svp-more{max-height:0;opacity:0;overflow:hidden;transition:max-height .6s cubic-bezier(.2,.7,.2,1),opacity .4s .1s}
.svp-panel.on .svp-more{max-height:340px;opacity:1}
.svp-more p{margin:14px 0 14px;max-width:440px;color:#d8ccb6;line-height:1.7}
.svp-more ul{list-style:none;margin:0 0 22px;padding:0;display:grid;gap:8px}
.svp-more li{color:#f3ead8;font-size:14.5px}
.svp-more li::before{content:"";display:inline-block;width:12px;height:2px;margin-right:10px;border-radius:2px;background:var(--gold-l);vertical-align:middle}
.svp-hint{margin:18px 0 0;color:var(--mut);font-size:13px;text-align:center}

/* steps */
.svp-steps-sec{padding:0 0 100px;text-align:center}
.svp-steps{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:48px}
.svp-steps::before{content:"";position:absolute;left:10%;right:10%;top:27px;border-top:1.5px dashed var(--gold);opacity:.5}
.svp-step{position:relative;padding:0 8px}
.svp-dot{position:relative;display:grid;place-items:center;width:54px;height:54px;margin:0 auto 18px;border-radius:50%;
  background:var(--gold);color:#fff;font:700 18px "Playfair Display",Georgia,serif;box-shadow:0 0 0 8px var(--cream)}
.svp-step h3{margin:0 0 8px;font:700 17px Inter,sans-serif;letter-spacing:0}
.svp-step p{margin:0;color:var(--mut);font-size:14.5px;line-height:1.65}

/* closing band */
.svp-cta{padding:90px 0;text-align:center;color:#fff;
  background:radial-gradient(600px 300px at 85% 0%,rgba(185,138,69,.28),transparent 70%),linear-gradient(135deg,#1f1810,#33271a 60%,#46351f)}
.svp-cta .svp-label{color:var(--gold-l)}
.svp-cta h2{color:#fff}
.svp-cta h2 span{color:var(--gold-l);font-style:italic}
.svp-cta p{margin:20px auto 28px;max-width:500px;color:#d8ccb6;font-size:17px;line-height:1.75}

@media (max-width:900px){
  .svp-quick{grid-template-columns:1fr}
  .svp-panels{flex-direction:column;height:auto}
  .svp-panel,.svp-panel.on{flex:none}
  .svp-panel h3{white-space:normal}
  .svp-panel{gap:26px}
  .svp-steps{grid-template-columns:1fr 1fr;row-gap:36px}
  .svp-steps::before{display:none}
}
@media (max-width:600px){
  .svp-hero{padding:90px 0 150px}
  .svp-main{padding:70px 0 60px}
  .svp-steps-sec{padding-bottom:60px}
  .svp-steps{grid-template-columns:1fr}
  .svp-cta{padding:60px 0}
}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const ICONS = {
  compass: svg(<><circle cx="12" cy="12" r="10" /><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z" /></>),
  bus: svg(<><path d="M8 6v6M15 6v6M2 12h19.6" /><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /><circle cx="7" cy="18" r="2" /><path d="M9 18h5" /><circle cx="16" cy="18" r="2" /></>),
  brief: svg(<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>),
  chat: svg(<><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></>),
  map: svg(<><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
};

const quick = [
  { icon: "chat", title: "Plan Your Trip", text: "Tell us your dates and group size and get a quick quote.", href: "/#enquiry" },
  { icon: "bus", title: "Choose a Vehicle", text: "Buses, tempo travellers and premium cars for every group.", href: "/fleet" },
  { icon: "map", title: "Explore Tours", text: "Browse holiday packages across India with clear pricing.", href: "/tours" },
];

const services = [
  { number: "01", icon: "compass", title: "Tour Packages", tag: "Explore Destinations",
    description: "Explore amazing destinations and plan memorable journeys with Holy Tours.",
    points: ["Domestic holiday and weekend tours", "Stay, sightseeing and transfers included", "Itineraries made around your plans"] },
  { number: "02", icon: "bus", title: "Bus Rental", tag: "Group Transportation",
    description: "Comfortable transportation solutions for group journeys and different travel needs.",
    points: ["Mini buses and full-size coaches", "Experienced, verified drivers", "Day trips and multi-day tours"] },
  { number: "03", icon: "brief", title: "Corporate Travel", tag: "Business Travel",
    description: "Travel solutions designed for businesses, corporate journeys and groups.",
    points: ["Staff and visitor transport", "Monthly and event arrangements", "Priority booking and support"] },
];

const steps = [
  ["Tell us your plan", "Share your dates, group size and destination."],
  ["Get a clear quote", "We send a written fare with no hidden charges."],
  ["Confirm your booking", "Pay a small advance and receive confirmation."],
  ["Travel with us", "Your vehicle arrives on time and our trip desk stays on call."],
];

export default function ServicesPage() {
  const [active, setActive] = useState(0);
  useReveal();

  return (
    <main className="svp">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="svp-hero">
        <div className="svp-wrap">
          <span className="svp-eyebrow in d1">DISCOVER HOLY TOURS</span>

          <h1 className="in d1">
            Travel More.
            <br />
            <span>Experience More.</span>
          </h1>

          <p className="in d2">
            Explore our travel services and discover comfortable ways to make every journey memorable.
          </p>

          <a href="#svp-services" className="svp-btn in d3">
            Explore Our Services <span>→</span>
          </a>
        </div>
      </section>

      {/* QUICK CARDS (overlap the hero) */}
      <div className="svp-quick-wrap">
        <div className="svp-wrap">
          <div className="svp-quick rv">
            {quick.map((q) => (
              <a key={q.title} href={q.href} className="svp-qcard">
                <div className="svp-qtop">
                  {ICONS[q.icon]}
                  <h3>{q.title}</h3>
                </div>
                <p>{q.text}</p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES: expanding panels */}
      <section className="svp-main" id="svp-services">
        <div className="svp-wrap">
          <div className="svp-main-head rv">
            <span className="svp-label">WHAT WE OFFER</span>
            <h2>
              Travel Solutions <span>For Every Journey.</span>
            </h2>
            <p>
              Whether you are planning a holiday, arranging transportation for a group or organizing
              business travel, explore the services offered by Holy Tours.
            </p>
          </div>

          <div className="svp-panels rv">
            {services.map((s, i) => (
              <article
                key={s.number}
                className={`svp-panel${active === i ? " on" : ""}`}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <div className="svp-panel-top">
                  <span className="svp-num" aria-hidden="true">{s.number}</span>
                  <span className="svp-icon">{ICONS[s.icon]}</span>
                </div>

                <div>
                  <span className="svp-tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <div className="svp-more">
                    <p>{s.description}</p>
                    <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    <a href="/#enquiry" className="svp-btn">Enquire Now <span>↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="svp-hint">Hover or tap a service to open it.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="svp-steps-sec">
        <div className="svp-wrap">
          <div className="rv">
            <span className="svp-label">HOW IT WORKS</span>
            <h2>Four Easy Steps</h2>
          </div>

          <div className="svp-steps">
            {steps.map(([title, text], i) => (
              <div key={title} className="svp-step rv" style={{ transitionDelay: `${i * 0.12}s` }}>
                <span className="svp-dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING BAND */}
      <section className="svp-cta">
        <div className="svp-wrap rv">
          <span className="svp-label">TRAVEL WITH PURPOSE</span>
          <h2>
            Every Journey Has a <span>Story.</span>
          </h2>
          <p>
            From exploring new destinations to travelling together with your team, choose a travel
            service that matches your plans.
          </p>
          <a href="/#enquiry" className="svp-btn">
            Plan Your Journey <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}