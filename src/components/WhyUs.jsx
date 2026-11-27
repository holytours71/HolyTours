import { Fragment } from "react";

/* All styles for this section live here, so this one file is enough. */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,700&display=swap");
section.wy{padding:88px 0}
.wy-head{text-align:center;margin-bottom:46px}
.wy-eyebrow{display:block;color:var(--or);font:700 12px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;margin-bottom:12px}
.wy-title{margin:0;font:700 clamp(32px,4.4vw,48px)/1.1 "Playfair Display",Georgia,serif;letter-spacing:-.01em}

/* staggered layout: 2 cards on top, 3 below, all centred */
.wy-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:24px;max-width:1040px;margin:0 auto}
.wy-break{flex-basis:100%;height:0}
.wy-slot{display:flex;flex:1 1 300px;max-width:312px}
.wy-slot.top{flex-basis:360px;max-width:384px}
.wy-float{display:flex;flex:1;animation:wy-float 6s ease-in-out infinite}
.wy-slot:hover .wy-float{animation-play-state:paused}
@keyframes wy-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}

.wy-card{position:relative;flex:1;display:flex;flex-direction:column;padding:40px 28px 26px;overflow:hidden;
  background:#fffdf9;border:1px solid var(--line);border-radius:16px;box-shadow:0 22px 40px -32px #1f2a3a66;
  transition:transform .35s cubic-bezier(.2,.7,.2,1),border-color .3s,box-shadow .35s}
.wy-card::before{content:"";position:absolute;left:0;top:0;height:3px;width:100%;background:linear-gradient(90deg,var(--or),var(--yl));
  transform:scaleX(0);transform-origin:left;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.wy-card:hover{transform:translateY(-5px);border-color:var(--or);box-shadow:0 30px 46px -28px #1f2a3a77}
.wy-card:hover::before{transform:scaleX(1)}

.wy-n{position:absolute;top:12px;left:20px;color:var(--or);opacity:.16;font:italic 700 60px/1 "Playfair Display",Georgia,serif;
  transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .3s}
.wy-card:hover .wy-n{transform:translateY(-4px) scale(1.12) rotate(-6deg);opacity:.3}
.wy-q{position:relative;margin:0 0 22px;font-style:italic;font-size:17px;line-height:1.65;color:var(--ink)}
.wy-by{margin-top:auto;color:var(--or);font:700 13px Inter,sans-serif;transition:letter-spacing .3s}
.wy-card:hover .wy-by{letter-spacing:.03em}

@media (max-width:760px){
  section.wy{padding:60px 0}
  .wy-break{display:none}
  .wy-slot,.wy-slot.top{flex-basis:100%;max-width:none}
}
`;

// [statement, label]
const REASONS = [
  ["Every fare is quoted in writing before you pay, so there are no surprises at the end of the trip.", "Transparent fares"],
  ["Experienced, background-checked drivers who are punctual, courteous and know every route.", "Verified chauffeurs"],
  ["Each vehicle is cleaned and inspected before every journey, so you always travel in comfort.", "Well-kept vehicles"],
  ["Our trip desk is on call day and night for breakdowns, changes and any help you need on the road.", "24/7 trip desk"],
  ["A Nagpur-based team that knows the roads, the weather and the best stops from Pench to Shirdi.", "Local route knowledge"],
];

export default function WhyUs() {
  return (
    <section id="why" className="wy">
      <style>{CSS}</style>
      <div className="wrap">
        <div className="wy-head rv">
          <span className="wy-eyebrow">Why choose us</span>
          <h2 className="wy-title">Why Travel with Holy</h2>
        </div>

        <div className="wy-grid">
          {REASONS.map(([text, label], i) => (
            <Fragment key={label}>
              <div className={`wy-slot rv${i < 2 ? " top" : ""}`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="wy-float" style={{ animationDuration: `${5.5 + i * 0.7}s`, animationDelay: `${-i * 1.1}s` }}>
                  <article className="wy-card">
                    <span className="wy-n" aria-hidden="true">{`0${i + 1}`}</span>
                    <p className="wy-q">{text}</p>
                    <span className="wy-by">— {label}</span>
                  </article>
                </div>
              </div>
              {i === 1 && <span className="wy-break" />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}