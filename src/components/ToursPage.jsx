import { useState } from "react";
import useReveal from "../hooks/useReveal";

/* Tours page. All styles live in this file, so this one file is enough. */
const WHATSAPP_NUMBER = ""; // your number with country code, no + or spaces, e.g. "919876543210" (empty = WhatsApp asks who to send to)

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,700&display=swap");
.trp h1,.trp h2,.trp h3{font-family:"Playfair Display",Georgia,serif;letter-spacing:-.01em}
.trp-wrap{width:100%;max-width:1180px;margin:0 auto;padding:0 24px;position:relative}
.trp-label{display:block;margin-bottom:12px;color:var(--or);font:700 12px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase}

/* hero */
.trp-hero{position:relative;overflow:hidden;padding:80px 0;
  background:
    radial-gradient(60% 70% at 4% 28%,#f9e2a0cc 0%,transparent 70%),
    radial-gradient(55% 60% at 96% 6%,#f6c8a8b3 0%,transparent 70%),
    radial-gradient(50% 60% at 86% 100%,#dfe9dc99 0%,transparent 70%),
    linear-gradient(180deg,#fbf5ea,#faf4ec)}
.trp-hero-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center}
.trp-hero h1{margin:0;font-size:clamp(38px,5.4vw,66px);font-weight:700;line-height:1.05}
.trp-hero h1 span{color:var(--or)}
.trp-hero p{max-width:540px;margin:20px 0 0;color:var(--muted);font-size:18px;line-height:1.75}
.trp-stamp{position:relative;width:min(340px,100%);aspect-ratio:1;margin:0 auto}
.trp-stamp svg{position:absolute;inset:0;width:100%;height:100%;animation:trp-spin 40s linear infinite}
.trp-stamp text{fill:var(--ink);font:700 14px Inter,sans-serif;letter-spacing:.12em}
.trp-stamp img{position:absolute;left:22%;top:22%;width:56%;height:56%;object-fit:contain;filter:drop-shadow(0 14px 18px #e67a1f40)}
.trp-stamp::before{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px dashed #e67a1f66}
@keyframes trp-spin{to{transform:rotate(360deg)}}

/* planner */
.trp-sec{padding:70px 0 90px;background:var(--bg)}
.trp-head{text-align:center;max-width:650px;margin:0 auto 34px}
.trp-head h2{margin:0 0 12px;font-size:clamp(28px,4vw,42px);font-weight:700;line-height:1.12}
.trp-head p{margin:0;color:var(--muted);line-height:1.7}
.trp-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:22px}
.trp-pill{padding:10px 20px;border:1px solid var(--line);border-radius:99px;background:#fffdf9;color:var(--muted);font:600 14px Inter,sans-serif;cursor:pointer;transition:all .25s}
.trp-pill:hover{color:var(--ink);border-color:var(--or)}
.trp-pill.on{background:var(--or);border-color:var(--or);color:#fff}
.trp-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 30px;margin-bottom:28px;padding:16px 22px;
  border:1px solid var(--line);border-radius:14px;background:#fffdf9}
.trp-tools label{display:flex;align-items:center;gap:14px;margin:0;color:var(--ink);font:600 14px Inter,sans-serif}
.trp-tools input[type=range]{width:200px;padding:0;border:0;background:none;accent-color:var(--or)}
.trp-tools b{min-width:74px;color:var(--or)}
.trp-tools select{width:auto;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);font:500 14px Inter,sans-serif}
.trp-count{color:var(--muted);font:500 14px Inter,sans-serif}

/* boarding-pass cards */
.trp-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.trp-ticket{display:grid;grid-template-columns:140px 1fr 170px;overflow:hidden;border:1px solid var(--line);border-radius:18px;background:#fffdf9;
  box-shadow:0 22px 40px -32px #1f2a3a66;animation:trp-pop .55s cubic-bezier(.2,.7,.2,1) both;transition:transform .35s,border-color .3s,box-shadow .35s}
.trp-ticket:hover{transform:translateY(-5px);border-color:var(--or);box-shadow:0 30px 46px -28px #1f2a3a77}
@keyframes trp-pop{from{opacity:0;transform:translateY(18px)}}
.trp-img{position:relative;background:linear-gradient(145deg,var(--p1),var(--p2))}
.trp-img::before{content:"";position:absolute;inset:0;background:var(--logo) center/60% no-repeat;opacity:.2}
.trp-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.trp-loc{position:absolute;left:10px;top:10px;padding:5px 10px;border-radius:99px;background:#fffdf9;color:var(--ink);font:700 11px Inter,sans-serif}
.trp-main{padding:22px 22px 20px}
.trp-route{display:flex;align-items:center;gap:10px;margin-bottom:12px;color:var(--muted);font:700 11px Inter,sans-serif;letter-spacing:.16em}
.trp-route svg{width:18px;height:18px;color:var(--or)}
.trp-main h3{margin:0 0 8px;font-size:22px;font-weight:700;line-height:1.2;letter-spacing:0}
.trp-main p{margin:0 0 14px;color:var(--muted);font-size:14px;line-height:1.7}
.trp-dur{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:99px;background:var(--tint);color:var(--or);font:700 12.5px Inter,sans-serif}
.trp-dur svg{width:15px;height:15px}
.trp-stub{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;padding:20px 16px;text-align:center;border-left:2px dashed var(--line);background:var(--tint)}
.trp-stub::before,.trp-stub::after{content:"";position:absolute;left:-12px;width:22px;height:22px;border-radius:50%;background:var(--bg);border:1px solid var(--line)}
.trp-stub::before{top:-12px}
.trp-stub::after{bottom:-12px}
.trp-stub small{color:var(--muted);font:600 11px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase}
.trp-stub strong{font:700 26px "Playfair Display",Georgia,serif}
.trp-stub span{margin-bottom:10px;color:var(--muted);font-size:12px}
.trp-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border:0;border-radius:8px;background:var(--or);color:#fff;font:600 13.5px Inter,sans-serif;text-decoration:none;cursor:pointer;transition:filter .2s}
.trp-btn:hover{filter:brightness(.93)}
.trp-empty{grid-column:1/-1;padding:40px 15px;text-align:center;color:var(--muted)}

/* custom trip band */
.trp-cta{padding:84px 0;text-align:center;color:#fff;
  background:radial-gradient(700px 380px at 90% 0%,#f6c9451f,transparent 70%),linear-gradient(135deg,#10171f 0%,#1b2630 55%,#26302f 100%)}
.trp-cta h2{margin:0 auto 14px;max-width:700px;font-size:clamp(28px,4.4vw,44px);font-weight:700;line-height:1.12}
.trp-cta p{max-width:520px;margin:0 auto 28px;color:#b9c0c8;line-height:1.75}

@media (max-width:1060px){
  .trp-grid{grid-template-columns:1fr}
}
@media (max-width:900px){
  .trp-hero-grid{grid-template-columns:1fr}
  .trp-stamp{width:min(260px,100%)}
}
@media (max-width:640px){
  .trp-hero{padding:60px 0}
  .trp-sec{padding:50px 0 60px}
  .trp-ticket{grid-template-columns:1fr}
  .trp-img{height:170px}
  .trp-stub{border-left:0;border-top:2px dashed var(--line);flex-direction:row;flex-wrap:wrap;justify-content:space-between;text-align:left}
  .trp-stub::before,.trp-stub::after{display:none}
  .trp-tools{flex-direction:column;align-items:stretch}
  .trp-tools input[type=range]{width:100%}
}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const PLANE = svg(<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />);
const CLOCK = svg(<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>);
const ARROW = svg(<path d="M7 17 17 7M8 7h9v9" />);

const LOGO = `${import.meta.env.BASE_URL}logo.png`;

// To show real photos, put the images in public/images/ with these names. Without them a soft logo background is shown.
const tours = [
  { id: 1, name: "Rajasthan Royal Tour", location: "Rajasthan", duration: "5 Days / 4 Nights", days: 5, price: "₹12,999", amount: 12999, image: "/images/rajasthan.jpg",
    description: "Explore royal palaces, beautiful lakes, forts and the cultural beauty of Rajasthan." },
  { id: 2, name: "Himachal Adventure Tour", location: "Himachal", duration: "6 Days / 5 Nights", days: 6, price: "₹15,999", amount: 15999, image: "/images/himachal.jpg",
    description: "Experience beautiful mountains, peaceful valleys and the amazing beauty of Himachal." },
  { id: 3, name: "Goa Beach Holiday", location: "Goa", duration: "4 Days / 3 Nights", days: 4, price: "₹9,999", amount: 9999, image: "/images/goa.jpg",
    description: "Enjoy beautiful beaches, sunset views and memorable moments in Goa." },
  { id: 4, name: "Kashmir Paradise Tour", location: "Kashmir", duration: "6 Days / 5 Nights", days: 6, price: "₹18,999", amount: 18999, image: "/images/kashmir.jpg",
    description: "Discover the beauty of Kashmir with stunning mountains, gardens and lakes." },
  { id: 5, name: "Kerala Nature Tour", location: "Kerala", duration: "5 Days / 4 Nights", days: 5, price: "₹14,999", amount: 14999, image: "/images/kerala.jpg",
    description: "Explore peaceful backwaters, green landscapes and beautiful hill stations." },
  { id: 6, name: "Uttarakhand Spiritual Tour", location: "Uttarakhand", duration: "5 Days / 4 Nights", days: 5, price: "₹13,999", amount: 13999, image: "/images/uttarakhand.jpg",
    description: "Experience peaceful temples, beautiful mountains and spiritual destinations." },
];

const categories = ["All Tours", "Rajasthan", "Himachal", "Goa", "Kashmir", "Kerala", "Uttarakhand"];
const MAX = 20000;

export default function ToursPage() {
  const [category, setCategory] = useState("All Tours");
  const [budget, setBudget] = useState(MAX);
  const [sort, setSort] = useState("featured");
  useReveal();

  const list = tours
    .filter((t) => (category === "All Tours" || t.location === category) && t.amount <= budget)
    .sort((a, b) =>
      sort === "low" ? a.amount - b.amount : sort === "high" ? b.amount - a.amount : sort === "days" ? a.days - b.days : a.id - b.id
    );

  const handleEnquiry = (tour) => {
    const message = `Hello Holy Tours!

I am interested in the ${tour.name}.

Duration: ${tour.duration}
Package Price: ${tour.price}

Please share more details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="trp">
      <style>{CSS}</style>

      {/* HERO SECTION */}
      <section className="trp-hero">
        <div className="trp-wrap trp-hero-grid">
          <div>
            <span className="trp-label in d1">Discover Your Next Adventure</span>
            <h1 className="in d1">
              Explore Amazing
              <br />
              <span>Tour Packages</span>
            </h1>
            <p className="in d2">
              Discover beautiful destinations, experience new cultures and create unforgettable travel memories with Holy Tours.
            </p>
          </div>

          <div className="trp-stamp in d3" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs><path id="trp-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
              <text><textPath href="#trp-ring" textLength="505" lengthAdjust="spacing">EXPLORE • DISCOVER • TRAVEL • ENJOY • REPEAT •</textPath></text>
            </svg>
            <img src={LOGO} alt="" />
          </div>
        </div>
      </section>

      {/* TOUR PLANNER */}
      <section className="trp-sec">
        <div className="trp-wrap">
          <div className="trp-head rv">
            <span className="trp-label">OUR TOUR COLLECTION</span>
            <h2>Find Your Perfect Holiday</h2>
            <p>Choose your favourite destination, set your budget and explore our exciting travel packages.</p>
          </div>

          <div className="trp-pills rv" role="group" aria-label="Destination">
            {categories.map((c) => (
              <button key={c} type="button" className={`trp-pill${category === c ? " on" : ""}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="trp-tools rv">
            <label>
              Budget up to <b>₹{budget.toLocaleString("en-IN")}</b>
              <input type="range" min="8000" max={MAX} step="1000" value={budget} onChange={(e) => setBudget(+e.target.value)} />
            </label>
            <label>
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="days">Shortest trip first</option>
              </select>
            </label>
            <span className="trp-count">Showing {list.length} of {tours.length} tours</span>
          </div>

          <div className="trp-grid">
            {list.length > 0 ? (
              list.map((tour, i) => (
                <article className="trp-ticket" key={tour.id} style={{ animationDelay: `${i * 70}ms` }}>
                  <div className="trp-img">
                    <img src={tour.image} alt={tour.name} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                    <span className="trp-loc">{tour.location}</span>
                  </div>

                  <div className="trp-main">
                    <div className="trp-route"><span>NAGPUR</span>{PLANE}<span>{tour.location.toUpperCase()}</span></div>
                    <h3>{tour.name}</h3>
                    <p>{tour.description}</p>
                    <span className="trp-dur">{CLOCK}{tour.duration}</span>
                  </div>

                  <div className="trp-stub">
                    <small>Starting price</small>
                    <strong>{tour.price}</strong>
                    <span>per person</span>
                    <button type="button" className="trp-btn" onClick={() => handleEnquiry(tour)}>
                      Enquire Now {ARROW}
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="trp-empty">No tour packages match this budget. Try a higher budget or another destination.</div>
            )}
          </div>
        </div>
      </section>

      {/* CUSTOM TRIP */}
      <section className="trp-cta">
        <div className="trp-wrap">
          <h2 className="rv">Can't Find Your Dream Destination?</h2>
          <p className="rv">Let us help you plan a customised trip according to your preferences.</p>
          <a href="/contact" className="trp-btn rv">Plan Your Trip {ARROW}</a>
        </div>
      </section>
    </main>
  );
}