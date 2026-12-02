import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal";

/* Fleet page. All styles live in this file, so this one file is enough. */

/* Demo photos, used only when your own photo in public/images is missing */
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;
const HERO = u("photo-1449965408869-eaa3f722e40d");
const PROMO_CAR = u("photo-1503376780353-7e6692767b70");
const PROMO_MAN = u("photo-1511919884226-fd3cad34687c");

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,700&display=swap");
.flt h1,.flt h2,.flt h3.pf{font-family:"Playfair Display",Georgia,serif;letter-spacing:-.01em}
.flt-wrap{width:100%;max-width:1180px;margin:0 auto;padding:0 24px;position:relative}
.flt-label{display:block;color:var(--or);font:700 12px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase}
.flt-sec{padding:80px 0}
.flt-head{text-align:center;max-width:680px;margin:0 auto 36px}
.flt-head h2{margin:12px 0;font-size:clamp(28px,4vw,42px);font-weight:700;line-height:1.12}
.flt-head p{margin:0;color:var(--muted);line-height:1.7}
.flt-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border:0;border-radius:8px;background:var(--or);color:#fff;
  font:600 14.5px Inter,sans-serif;text-decoration:none;cursor:pointer;transition:filter .2s,transform .25s}
.flt-btn:hover{filter:brightness(.93);transform:translateY(-2px)}
.flt-btn.dark{background:var(--ink)}
.flt-btn.sm{padding:10px 16px;font-size:13px;border-radius:7px}

/* hero */
.flt-hero{position:relative;padding:110px 0 150px;text-align:center;color:#fff;background-color:#10171f;background-size:cover;background-position:center}
.flt-pill{display:inline-block;padding:8px 16px;border:1px solid #ffffff55;border-radius:99px;background:#ffffff1a;color:#fff;
  font:700 11.5px Inter,sans-serif;letter-spacing:.18em;backdrop-filter:blur(6px)}
.flt-hero h1{margin:22px 0 0;font-size:clamp(38px,5.8vw,68px);font-weight:700;line-height:1.05;color:#fff}
.flt-hero h1 span{color:var(--yl)}
.flt-hero p{max-width:600px;margin:20px auto 0;color:#e3e8ee;font-size:18px;line-height:1.75}

/* search bar overlapping the hero */
.flt-find-wrap{position:relative;z-index:3;margin-top:-84px}
.flt-search{background:#fffdf9;border:1px solid var(--line);border-radius:16px;box-shadow:0 36px 60px -34px #10171faa;overflow:hidden}
.flt-tabs{display:flex;gap:4px;padding:10px 14px 0;background:var(--tint);border-bottom:1px solid var(--line)}
.flt-tab{padding:12px 20px;border:0;border-radius:10px 10px 0 0;background:transparent;color:var(--muted);font:700 13.5px Inter,sans-serif;cursor:pointer;transition:all .25s}
.flt-tab:hover{color:var(--ink)}
.flt-tab.on{background:#fffdf9;color:var(--ink);box-shadow:inset 0 3px 0 var(--or)}
.flt-fields{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr 1fr auto;gap:14px;align-items:end;padding:22px 24px}
.flt-f{display:flex;flex-direction:column;gap:7px;min-width:0}
.flt-f label{color:var(--muted);font:700 11.5px Inter,sans-serif;letter-spacing:.06em}
.flt-f input{width:100%;padding:12px 12px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);font:500 14px Inter,sans-serif;outline:none;transition:border-color .2s,box-shadow .2s}
.flt-f input:focus{border-color:var(--or);box-shadow:0 0 0 3px #e67a1f22}
.flt-fields .flt-btn{height:46px;background:var(--yl);color:var(--ink);font-weight:800}

/* cards */
.flt-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:30px}
.flt-chip{padding:9px 18px;border:1px solid var(--line);border-radius:99px;background:#fffdf9;color:var(--muted);font:600 13.5px Inter,sans-serif;cursor:pointer;transition:all .25s}
.flt-chip:hover{color:var(--ink);border-color:var(--or)}
.flt-chip.on{background:var(--or);border-color:var(--or);color:#fff}
.flt-cards{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}
.flt-card{display:flex;flex-direction:column;overflow:hidden;background:#fffdf9;border:1px solid var(--line);border-radius:14px;
  box-shadow:0 18px 34px -28px #1f2a3a77;animation:flt-in .5s cubic-bezier(.2,.7,.2,1) both;transition:transform .3s,box-shadow .3s,border-color .3s}
.flt-card:hover{transform:translateY(-6px);border-color:var(--or);box-shadow:0 28px 40px -24px #1f2a3a88}
@keyframes flt-in{from{opacity:0;transform:translateY(14px)}}
.flt-img{position:relative;height:130px;overflow:hidden;background:linear-gradient(145deg,var(--p1),var(--p2))}
.flt-img::before{content:"";position:absolute;inset:0;background:var(--logo) center/36% no-repeat;opacity:.2}
.flt-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s}
.flt-card:hover .flt-img img{transform:scale(1.1)}
.flt-body{display:flex;flex-direction:column;flex:1;padding:16px}
.flt-body h3{margin:0;font:700 17px Inter,sans-serif;letter-spacing:0}
.flt-body small{display:block;margin-top:2px;color:var(--muted);font-size:12px}
.flt-meta{display:flex;gap:14px;margin:12px 0;color:var(--muted);font:600 12px Inter,sans-serif}
.flt-meta span{display:inline-flex;align-items:center;gap:5px}
.flt-meta svg{width:15px;height:15px;color:var(--or)}
.flt-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-top:auto;padding-top:12px;border-top:1px solid var(--line)}
.flt-from{font:600 11px Inter,sans-serif;color:var(--muted)}
.flt-from b{display:block;color:var(--ink);font:800 18px Inter,sans-serif}
.flt-from b em{color:var(--muted);font:500 11px Inter,sans-serif;font-style:normal}
.flt-viewall{margin-top:30px;text-align:center}

/* promo banners */
.flt-promos{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.flt-promo{position:relative;overflow:hidden;display:flex;align-items:center;min-height:210px;padding:32px;border-radius:18px;transition:transform .35s}
.flt-promo:hover{transform:translateY(-5px)}
.flt-promo.a{background:linear-gradient(110deg,var(--yl) 0%,#f9d86a 55%,#f0b429 100%);color:var(--ink)}
.flt-promo.b{background:linear-gradient(110deg,#fff 0%,#f3f6fa 100%);border:1px solid var(--line);color:var(--ink)}
.flt-promo-text{position:relative;z-index:2;max-width:56%}
.flt-promo h3{margin:6px 0 8px;font:700 clamp(24px,2.6vw,32px)/1.1 "Playfair Display",Georgia,serif;letter-spacing:0}
.flt-promo p{margin:0 0 18px;font-size:14px;line-height:1.6;opacity:.85}
.flt-promo-photo{position:absolute;right:0;top:0;bottom:0;width:48%;background-size:cover;background-position:center;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 40%);mask-image:linear-gradient(90deg,transparent,#000 40%);transition:transform .8s}
.flt-promo:hover .flt-promo-photo{transform:scale(1.07)}

/* top deals carousel */
.flt-deals-head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:24px}
.flt-deals-head h2{margin:10px 0 0;font-size:clamp(26px,3.4vw,36px);font-weight:700;line-height:1.1}
.flt-arrows{display:flex;gap:10px}
.flt-ar{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--line);border-radius:50%;background:#fffdf9;color:var(--ink);font-size:20px;cursor:pointer;transition:all .2s}
.flt-ar:hover{background:var(--or);border-color:var(--or);color:#fff;transform:scale(1.08)}
.flt-dtrack{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 18px;scrollbar-width:none}
.flt-dtrack::-webkit-scrollbar{display:none}
.flt-deal{position:relative;flex:none;width:232px;scroll-snap-align:start;overflow:hidden;background:#fffdf9;border:1px solid var(--line);border-radius:14px;
  box-shadow:0 18px 34px -28px #1f2a3a77;transition:transform .3s,border-color .3s}
.flt-deal:hover{transform:translateY(-6px);border-color:var(--or)}
.flt-badge{position:absolute;top:12px;left:12px;z-index:2;padding:5px 10px;border-radius:6px;background:var(--yl);color:var(--ink);font:800 10.5px Inter,sans-serif;letter-spacing:.06em}
.flt-deal .flt-img{height:118px}
.flt-deal .flt-body{padding:14px 16px 16px}

/* how it works */
.flt-how{background:var(--tint);border-block:1px solid var(--line)}
.flt-steps{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:18px}
.flt-steps::before{content:"";position:absolute;left:10%;right:10%;top:27px;border-top:2px dashed #e67a1f55}
.flt-step{position:relative;text-align:center;padding:0 6px}
.flt-dot{position:relative;display:grid;place-items:center;width:54px;height:54px;margin:0 auto 16px;border-radius:50%;background:var(--or);color:#fff;
  font:700 18px "Playfair Display",Georgia,serif;box-shadow:0 0 0 8px var(--tint);transition:transform .35s}
.flt-step:hover .flt-dot{transform:scale(1.12) rotate(-6deg)}
.flt-step h3{margin:0 0 6px;font:700 16px Inter,sans-serif;letter-spacing:0}
.flt-step p{margin:0;color:var(--muted);font-size:13.5px;line-height:1.6}

/* comfort features */
.flt-fgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.flt-fbox{padding:30px 22px;text-align:center;background:#fffdf9;border:1px solid var(--line);border-radius:14px;transition:transform .3s,border-color .3s}
.flt-fbox:hover{transform:translateY(-4px);border-color:var(--or)}
.flt-ficon{display:grid;place-items:center;width:50px;height:50px;margin:0 auto 16px;border-radius:12px;background:var(--p1);color:var(--or)}
.flt-ficon svg{width:24px;height:24px}
.flt-fbox h3{margin:0 0 8px;font:700 17px Inter,sans-serif;letter-spacing:0}
.flt-fbox p{margin:0;color:var(--muted);font-size:14px;line-height:1.7}

/* why (dark) */
.flt-why{color:#fff;background:radial-gradient(700px 380px at 90% 0%,#f6c9451f,transparent 70%),linear-gradient(135deg,#10171f 0%,#1b2630 55%,#26302f 100%)}
.flt-why-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:60px}
.flt-why .flt-label{color:var(--yl)}
.flt-why h2{margin:16px 0;color:#fff;font-size:clamp(30px,4vw,43px);font-weight:700;line-height:1.15}
.flt-why p{margin:0;color:#b9c0c8;line-height:1.8}
.flt-why-list{display:grid;gap:16px}
.flt-why-list div{padding:18px 20px;border:1px solid #ffffff24;border-radius:14px;background:linear-gradient(145deg,#ffffff12,#ffffff06);color:#eef1f4;transition:transform .3s,border-color .3s}
.flt-why-list div:hover{transform:translateX(6px);border-color:var(--yl)}
.flt-why-list div::before{content:"";display:inline-block;width:14px;height:3px;margin-right:12px;border-radius:2px;background:var(--yl);vertical-align:middle}

/* occasions marquee */
.flt-marquee{overflow:hidden;padding:6px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.flt-track{display:flex;gap:16px;width:max-content;animation:flt-slide 32s linear infinite}
.flt-marquee:hover .flt-track{animation-play-state:paused}
@keyframes flt-slide{to{transform:translateX(-50%)}}
.flt-occ{display:flex;align-items:center;gap:12px;padding:14px 22px 14px 14px;border:1px solid var(--line);border-radius:99px;background:#fffdf9;white-space:nowrap;font:600 15px Inter,sans-serif}
.flt-occ span{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--p1);color:var(--or)}
.flt-occ svg{width:20px;height:20px}

/* reviews */
.flt-rev{background:var(--tint);border-block:1px solid var(--line)}
.flt-rgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.flt-r{padding:26px;background:#fffdf9;border:1px solid var(--line);border-radius:14px;transition:transform .3s,box-shadow .3s}
.flt-r:hover{transform:translateY(-5px);box-shadow:0 26px 40px -30px #1f2a3a88}
.flt-stars{color:#f0b429;letter-spacing:3px;font-size:15px}
.flt-r p{margin:12px 0 18px;color:var(--ink);line-height:1.75;font-size:14.5px}
.flt-who{display:flex;align-items:center;gap:12px}
.flt-av{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--or);color:#fff;font:700 15px Inter,sans-serif}
.flt-who b{display:block;font:700 14px Inter,sans-serif}
.flt-who small{color:var(--muted);font-size:12px}

/* call to action */
.flt-cta{padding:85px 0;text-align:center;background:var(--tint);border-top:1px solid var(--line)}
.flt-cta h2{max-width:720px;margin:16px auto;font-size:clamp(30px,5vw,46px);font-weight:700;line-height:1.12}
.flt-cta p{max-width:560px;margin:0 auto 28px;color:var(--muted);line-height:1.8}

@media (max-width:1100px){
  .flt-cards{grid-template-columns:repeat(3,1fr)}
  .flt-fields{grid-template-columns:1fr 1fr 1fr}
  .flt-fields .flt-f:first-child{grid-column:1 / -1}
  .flt-fields .flt-btn{grid-column:1 / -1}
}
@media (max-width:960px){
  .flt-promos{grid-template-columns:1fr}
  .flt-steps{grid-template-columns:repeat(2,1fr);row-gap:34px}
  .flt-steps::before{display:none}
  .flt-fgrid{grid-template-columns:repeat(2,1fr)}
  .flt-why-grid{grid-template-columns:1fr;gap:30px}
  .flt-rgrid{grid-template-columns:1fr}
}
@media (max-width:640px){
  .flt-sec{padding:60px 0}
  .flt-hero{padding:80px 0 130px}
  .flt-cards{grid-template-columns:repeat(2,1fr);gap:12px}
  .flt-body{padding:12px}
  .flt-fields{grid-template-columns:1fr 1fr;padding:18px 16px}
  .flt-tab{padding:11px 12px;font-size:12px}
  .flt-promo{padding:24px}
  .flt-promo-text{max-width:70%}
  .flt-steps{grid-template-columns:1fr}
  .flt-fgrid{grid-template-columns:1fr}
  .flt-ar{display:none}
}
@media (max-width:420px){
  .flt-cards{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){
  .flt-track{animation:none}
}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const ICONS = {
  seat: svg(<><path d="M4 18v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" /><path d="M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" /><path d="M4 18h16M6 18v2M18 18v2" /></>),
  user: svg(<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>),
  snow: svg(<path d="M12 2v20M4.9 7l14.2 10M19.1 7 4.9 17" />),
  bag: svg(<><rect x="6" y="7" width="12" height="14" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M9 11v6M15 11v6" /></>),
  shield: svg(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>),
  family: svg(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>),
  brief: svg(<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>),
  heart: svg(<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" />),
  cap: svg(<><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>),
  temple: svg(<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3 3 8h18z" />),
  mountain: svg(<path d="m3 20 6-11 4 7 3-4 5 8z" />),
};

/* Sample rates, change them to your real ones. `max` is the seat capacity used for the group filter.
   Put real photos in public/images with these names; until then a demo photo is shown. */
const vehicles = [
  { name: "Premium Cars", type: "Small Families", max: 4, bags: 3, rate: "₹12", image: "/images/premium-car.jpg", demo: u("photo-1494976388531-d1058494cdd8") },
  { name: "Tempo Traveller", type: "Small & Medium Groups", max: 12, bags: 8, rate: "₹20", image: "/images/tempo-traveller.jpg", demo: u("photo-1464219789935-c2d9d9aba644") },
  { name: "Force Urbania", type: "Premium Group Travel", max: 14, bags: 10, rate: "₹28", image: "/images/urbania.jpg", demo: u("photo-1533473359331-0135ef1b58bf") },
  { name: "Mini Bus", type: "Medium Groups", max: 25, bags: 15, rate: "₹35", image: "/images/mini-bus.jpg", demo: u("photo-1570125909232-eb263c188f7e") },
  { name: "Luxury Bus", type: "Large Groups", max: 45, bags: 30, rate: "₹55", image: "/images/luxury-bus.jpg", demo: u("photo-1544620347-c4fd4a3d5957") },
];

const badges = ["POPULAR", "BEST VALUE", "PREMIUM", "EVENTS", "TOURS"];

const groups = [
  { label: "Any group size", min: 0 },
  { label: "5+ people", min: 5 },
  { label: "13+ people", min: 13 },
  { label: "26+ people", min: 26 },
];

const trips = ["Rent a Car", "One Way", "Long Term"];

const steps = [
  ["Search", "Share your pick-up place, dates and group size."],
  ["Choose", "Pick the vehicle that suits your group."],
  ["Get a quote", "We send a clear written fare, no hidden charges."],
  ["Confirm", "Pay a small advance and get your confirmation."],
  ["Travel", "Your vehicle arrives on time. Enjoy the trip."],
];

const features = [
  { icon: "seat", title: "Comfortable Seating", text: "Comfort-focused travel experience." },
  { icon: "snow", title: "Air Conditioning", text: "AC options where available." },
  { icon: "bag", title: "Luggage Space", text: "Storage based on vehicle type." },
  { icon: "shield", title: "Travel Safety", text: "Safety-focused travel arrangements." },
];

const travelTypes = [
  { icon: "family", title: "Family Vacations" },
  { icon: "brief", title: "Corporate Trips" },
  { icon: "heart", title: "Wedding Transportation" },
  { icon: "cap", title: "Educational Tours" },
  { icon: "temple", title: "Religious Tours" },
  { icon: "mountain", title: "Group Outings" },
];

/* Sample reviews, replace with your real customers' words */
const reviews = [
  ["Excellent service and clear pricing. The driver was on time and the vehicle was spotless.", "Customer", "Family trip"],
  ["Booked a tempo traveller for our office outing. Smooth booking and a comfortable ride.", "Customer", "Corporate outing"],
  ["Easy to enquire on WhatsApp and the quote was exactly what we paid. Would book again.", "Customer", "Weekend tour"],
];

const photoFallback = (v) => (e) => {
  const img = e.currentTarget;
  if (!img.dataset.f) {
    img.dataset.f = "1";
    img.src = v.demo;
  } else {
    img.style.display = "none";
  }
};

const whatsapp = (text) =>
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");

export default function FleetPage() {
  const [trip, setTrip] = useState(0);
  const [form, setForm] = useState({ place: "", d1: "", t1: "", d2: "", t2: "" });
  const [min, setMin] = useState(0);
  const [paused, setPaused] = useState(false);
  const track = useRef(null);
  useReveal();

  const list = vehicles.filter((v) => v.max >= min);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const search = (e) => {
    e.preventDefault();
    whatsapp(`Hello Holy Tours!

Enquiry type: ${trips[trip]}
Pick-up location: ${form.place}
Pick-up: ${form.d1} ${form.t1}
Drop-off: ${form.d2} ${form.t2}

Please share the available vehicles and fares.`);
  };

  const enquire = (v) =>
    whatsapp(`Hello Holy Tours!

I am interested in the ${v.name} (${v.type}, up to ${v.max} people).

Please share more details.`);

  const slide = (d) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector(".flt-deal");
    const w = card ? card.offsetWidth + 16 : 240;
    const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    if (d > 0 && end) t.scrollTo({ left: 0, behavior: "smooth" });
    else if (d < 0 && t.scrollLeft <= 4) t.scrollTo({ left: t.scrollWidth, behavior: "smooth" });
    else t.scrollBy({ left: d * w, behavior: "smooth" });
  };

  // Top deals auto-slide, stops while the mouse or finger is on it
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => slide(1), 3000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <main className="flt">
      <style>{CSS}</style>

      {/* HERO */}
      <section
        className="flt-hero"
        style={{ backgroundImage: `linear-gradient(180deg,rgba(16,23,31,.86),rgba(16,23,31,.58)),url("${HERO}")` }}
      >
        <div className="flt-wrap">
          <span className="flt-pill in d1">TRAVEL IN COMFORT</span>
          <h1 className="in d1">
            Our Fleet, Your <span>Journey</span>
          </h1>
          <p className="in d2">
            Discover comfortable travel options for family trips, group tours, corporate journeys and special occasions.
          </p>
        </div>
      </section>

      {/* SEARCH BAR (overlaps the hero) */}
      <div className="flt-find-wrap">
        <div className="flt-wrap">
          <form className="flt-search rv" onSubmit={search}>
            <div className="flt-tabs" role="tablist">
              {trips.map((t, i) => (
                <button key={t} type="button" role="tab" aria-selected={trip === i} className={`flt-tab${trip === i ? " on" : ""}`} onClick={() => setTrip(i)}>
                  {t}
                </button>
              ))}
            </div>

            <div className="flt-fields">
              <div className="flt-f">
                <label htmlFor="f-place">Pick-up Location</label>
                <input id="f-place" name="place" placeholder="e.g. Nagpur" value={form.place} onChange={change} required />
              </div>
              <div className="flt-f">
                <label htmlFor="f-d1">Pick-up Date</label>
                <input id="f-d1" type="date" name="d1" value={form.d1} onChange={change} required />
              </div>
              <div className="flt-f">
                <label htmlFor="f-t1">Pick-up Time</label>
                <input id="f-t1" type="time" name="t1" value={form.t1} onChange={change} />
              </div>
              <div className="flt-f">
                <label htmlFor="f-d2">Drop-off Date</label>
                <input id="f-d2" type="date" name="d2" value={form.d2} onChange={change} />
              </div>
              <div className="flt-f">
                <label htmlFor="f-t2">Drop-off Time</label>
                <input id="f-t2" type="time" name="t2" value={form.t2} onChange={change} />
              </div>
              <button type="submit" className="flt-btn">Get Quote</button>
            </div>
          </form>
        </div>
      </div>

      {/* CHOOSE YOUR RIDE */}
      <section className="flt-sec" id="flt-find">
        <div className="flt-wrap">
          <div className="flt-head rv">
            <span className="flt-label">OUR VEHICLES</span>
            <h2>Choose Your Ride</h2>
            <p>Find the perfect vehicle for your next journey. Rates shown are sample per-km fares.</p>
          </div>

          <div className="flt-chips rv" role="group" aria-label="Group size">
            {groups.map((g) => (
              <button key={g.label} type="button" className={`flt-chip${min === g.min ? " on" : ""}`} onClick={() => setMin(g.min)}>
                {g.label}
              </button>
            ))}
          </div>

          <div className="flt-cards">
            {list.map((v, i) => (
              <article className="flt-card" key={v.name} style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="flt-img">
                  <img src={v.image} alt={v.name} onError={photoFallback(v)} />
                </div>
                <div className="flt-body">
                  <h3>{v.name}</h3>
                  <small>{v.type}</small>
                  <div className="flt-meta">
                    <span>{ICONS.user}{v.max} Seats</span>
                    <span>{ICONS.bag}{v.bags} Bags</span>
                  </div>
                  <div className="flt-foot">
                    <div className="flt-from">From<b>{v.rate}<em> / km</em></b></div>
                    <button type="button" className="flt-btn sm" onClick={() => enquire(v)}>Enquire</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flt-viewall rv">
            <a href="/#enquiry" className="flt-btn dark">Need a custom vehicle? Enquire →</a>
          </div>
        </div>
      </section>

      {/* PROMO BANNERS */}
      <section className="flt-wrap" style={{ paddingBottom: 80 }}>
        <div className="flt-promos">
          <div className="flt-promo a rv">
            <div className="flt-promo-text">
              <span className="flt-label" style={{ color: "var(--ink)" }}>WEEKEND SPECIAL</span>
              <h3>Weekend Getaways</h3>
              <p>Planning a quick trip? Ask us for special weekend rates on cars and tempo travellers.</p>
              <a href="/#enquiry" className="flt-btn dark sm">Book Now</a>
            </div>
            <div className="flt-promo-photo" style={{ backgroundImage: `url("${PROMO_CAR}")` }} />
          </div>

          <div className="flt-promo b rv" style={{ transitionDelay: ".1s" }}>
            <div className="flt-promo-text">
              <span className="flt-label">LONG TERM RENTALS</span>
              <h3>Monthly &amp; Corporate</h3>
              <p>Perfect for business trips and extended stays. Ask for special long-term rates.</p>
              <a href="/contact" className="flt-btn sm">Learn More</a>
            </div>
            <div className="flt-promo-photo" style={{ backgroundImage: `url("${PROMO_MAN}")` }} />
          </div>
        </div>
      </section>

      {/* TOP DEALS CAROUSEL */}
      <section className="flt-wrap" style={{ paddingBottom: 80 }}>
        <div className="flt-deals-head rv">
          <div>
            <span className="flt-label">HANDPICKED FOR YOU</span>
            <h2>Top Deals</h2>
          </div>
          <div className="flt-arrows">
            <button type="button" className="flt-ar" onClick={() => slide(-1)} aria-label="Previous">‹</button>
            <button type="button" className="flt-ar" onClick={() => slide(1)} aria-label="Next">›</button>
          </div>
        </div>

        <div
          className="flt-dtrack rv"
          ref={track}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 2500)}
        >
          {vehicles.map((v, i) => (
            <article className="flt-deal" key={v.name}>
              <span className="flt-badge">{badges[i]}</span>
              <div className="flt-img">
                <img src={v.image} alt={v.name} onError={photoFallback(v)} />
              </div>
              <div className="flt-body">
                <h3>{v.name}</h3>
                <small>{v.type} · {v.max} seats</small>
                <div className="flt-foot">
                  <div className="flt-from">From<b>{v.rate}<em> / km</em></b></div>
                  <button type="button" className="flt-btn sm" onClick={() => enquire(v)}>Enquire</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="flt-sec flt-how">
        <div className="flt-wrap">
          <div className="flt-head rv">
            <span className="flt-label">HOW IT WORKS</span>
            <h2>Book in 5 Easy Steps</h2>
          </div>

          <div className="flt-steps">
            {steps.map(([title, text], i) => (
              <div className="flt-step rv" key={title} style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="flt-dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMFORT FEATURES */}
      <section className="flt-sec">
        <div className="flt-wrap">
          <div className="flt-head rv">
            <span className="flt-label">TRAVEL EXPERIENCE</span>
            <h2>Comfort That Matters</h2>
            <p>Enjoy a more comfortable journey with travel features based on your selected vehicle.</p>
          </div>

          <div className="flt-fgrid">
            {features.map((f, i) => (
              <div className="flt-fbox rv" key={f.title} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="flt-ficon">{ICONS[f.icon]}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="flt-sec flt-why">
        <div className="flt-wrap flt-why-grid">
          <div className="rv">
            <span className="flt-label">WHY HOLY TOURS</span>
            <h2>Making Every Journey More Comfortable</h2>
            <p>Every journey is different. Choose a travel option that suits your group size, destination and travel needs.</p>
          </div>

          <div className="flt-why-list rv" style={{ transitionDelay: ".12s" }}>
            <div>Options for different group sizes</div>
            <div>Vehicles for different travel needs</div>
            <div>Travel arrangements for short and long journeys</div>
            <div>Convenient enquiry and booking assistance</div>
          </div>
        </div>
      </section>

      {/* TRAVEL OCCASIONS */}
      <section className="flt-sec">
        <div className="flt-wrap">
          <div className="flt-head rv">
            <span className="flt-label">TRAVEL FOR EVERY OCCASION</span>
            <h2>Where Can You Travel?</h2>
            <p>Find suitable travel options for different occasions.</p>
          </div>
        </div>
        <div className="flt-marquee rv">
          <div className="flt-track">
            {[...travelTypes, ...travelTypes].map((t, i) => (
              <div className="flt-occ" key={t.title + i} aria-hidden={i >= travelTypes.length ? "true" : undefined}>
                <span>{ICONS[t.icon]}</span>{t.title}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="flt-sec flt-rev">
        <div className="flt-wrap">
          <div className="flt-head rv">
            <span className="flt-label">TESTIMONIALS</span>
            <h2>What Our Customers Say</h2>
          </div>

          <div className="flt-rgrid">
            {reviews.map(([text, name, trip], i) => (
              <div className="flt-r rv" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="flt-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p>{text}</p>
                <div className="flt-who">
                  <span className="flt-av">{name[0]}</span>
                  <span><b>{name}</b><small>{trip}</small></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="flt-cta">
        <div className="flt-wrap">
          <span className="flt-label rv">LET'S PLAN YOUR JOURNEY</span>
          <h2 className="rv">Your Journey Starts With the Right Ride.</h2>
          <p className="rv">Tell us about your travel plans and let us help you find a suitable travel option.</p>
          <a href="/#enquiry" className="flt-btn rv">Get a Quote →</a>
        </div>
      </section>
    </main>
  );
}