import { DESTINATIONS } from "../data/siteData";
import { money } from "../utils/helpers";

/* All styles for this section live here, so this one file is enough. */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap");
section#destinations.dx{position:relative;overflow:hidden;padding:88px 0;color:#fff;
  background:radial-gradient(700px 380px at 90% 0%,#f6c9451f,transparent 70%),linear-gradient(135deg,#10171f 0%,#1b2630 55%,#26302f 100%)!important;
  border:0!important}
.dx-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:64px;align-items:center}
.dx-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border:1px solid #f6c94559;border-radius:99px;
  background:#ffffff0a;color:var(--yl);font:700 11.5px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.dx-badge svg{width:14px;height:14px}
.dx h2{margin:18px 0 0;color:#fff;font:700 clamp(34px,4.4vw,50px)/1.08 "Playfair Display",Georgia,serif;letter-spacing:-.01em}
.dx-lead{margin:20px 0 0;max-width:520px;color:#b9c0c8;font-size:17px;line-height:1.7}
.dx-feats{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:22px 28px}
.dx-feats li{display:flex;gap:12px;align-items:flex-start}
.dx-feats svg{flex:none;width:20px;height:20px;margin-top:1px;color:var(--yl)}
.dx-feats b{display:block;color:#fff;font:700 13.5px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.dx-feats small{display:block;margin-top:3px;color:#98a1ab;font-size:13px;line-height:1.5}

/* glass card with the destinations */
.dx-card{display:grid;gap:2px;padding:14px;border:1px solid #ffffff24;border-radius:28px;
  background:linear-gradient(145deg,#ffffff12,#ffffff06);
  box-shadow:0 0 0 12px #ffffff08,0 40px 80px -34px #000c}
.dx-row{display:grid;grid-template-columns:44px 1fr auto;gap:14px;align-items:center;width:100%;padding:10px 12px;
  border:0;border-radius:16px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background .25s,transform .25s}
.dx-row:hover{background:#ffffff12;transform:translateX(4px)}
.dx-tile{display:grid;place-items:center;width:44px;height:44px;border-radius:12px}
.dx-tile svg{width:22px;height:22px}
.dx-txt b{display:block;color:#fff;font:700 16.5px Inter,sans-serif}
.dx-txt small{display:block;color:#98a1ab;font-size:13px}
.dx-price{display:inline-flex;align-items:center;gap:6px;color:var(--yl);font:700 13.5px Inter,sans-serif;white-space:nowrap}
.dx-price svg{width:14px;height:14px;opacity:0;transform:translateX(-6px);transition:opacity .25s,transform .25s}
.dx-row:hover .dx-price svg{opacity:1;transform:none}
@media (max-width:960px){.dx-grid{grid-template-columns:1fr;gap:44px}}
@media (max-width:560px){section#destinations.dx{padding:60px 0}.dx-feats{grid-template-columns:1fr}.dx-price svg{display:none}.dx-price{font-size:12.5px}}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const PIN = svg(<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>);
const CHECK = svg(<><circle cx="12" cy="12" r="10" /><path d="m8 12.5 3 3 5-6" /></>);
const ARROW = svg(<path d="M5 12h14M13 6l6 6-6 6" />);

const FEATURES = [
  ["Fixed fares", "Price agreed in writing before you travel."],
  ["Verified drivers", "Experienced chauffeurs who know every route."],
  ["Flexible stops", "Add photo, food and rest breaks on the way."],
  ["24/7 trip desk", "Help on call whenever you need it."],
];

// background, icon colour
const TINTS = [["#f6c94528", "#f6c945"], ["#3daa7829", "#4cc38a"], ["#ee634f29", "#f0705f"]];

export default function Destinations({ onQuote }) {
  return (
    <section id="destinations" className="dx">
      <style>{CSS}</style>
      <div className="wrap dx-grid">
        <div className="rv">
          <span className="dx-badge">{PIN} Fixed-fare trips</span>
          <h2>Popular Destinations from Nagpur</h2>
          <p className="dx-lead">
            Weekend getaways, wildlife safaris and pilgrimages with the fare fixed in advance.
            Tap a destination to start your quote.
          </p>
          <ul className="dx-feats">
            {FEATURES.map(([title, text]) => (
              <li key={title}>{CHECK}<div><b>{title}</b><small>{text}</small></div></li>
            ))}
          </ul>
        </div>

        <div className="dx-card rv" style={{ transitionDelay: ".12s" }}>
          {DESTINATIONS.map(([name, note, price], i) => (
            <button key={name} type="button" className="dx-row"
              onClick={() => onQuote(`Trip to ${name}`, `${name} added to your quote request.`)}>
              <span className="dx-tile" style={{ background: TINTS[i % 3][0], color: TINTS[i % 3][1] }}>{PIN}</span>
              <span className="dx-txt"><b>{name}</b><small>{note}</small></span>
              <span className="dx-price">From {money(price)} {ARROW}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}