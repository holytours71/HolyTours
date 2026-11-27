import { useEffect, useState } from "react";

/* All styles for this section live here, so this one file is enough. */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap");
.sx-head{text-align:center;max-width:640px;margin:0 auto}
.sx-eyebrow{display:block;color:var(--or);font:700 12px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;margin-bottom:12px}
.sx-title{font:700 clamp(32px,4.4vw,48px)/1.1 "Playfair Display",Georgia,serif;letter-spacing:-.01em;margin:0}
.sx-sub{margin:14px 0 0;color:var(--muted);font-size:15px}
.sx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;max-width:1040px;margin:48px auto 0}

.oc{display:flex;flex-direction:column;text-align:left;font:inherit;color:inherit;cursor:pointer;
  background:#fffdf9;border:1px solid var(--line);border-radius:16px;padding:28px;
  box-shadow:0 22px 40px -32px #1f2a3a66;
  transition:transform .3s cubic-bezier(.2,.7,.2,1),border-color .3s,box-shadow .3s}
.oc:hover{transform:translateY(-4px);border-color:var(--or);box-shadow:0 28px 44px -28px #1f2a3a77}
.oc-i{display:grid;place-items:center;width:40px;height:40px;border-radius:10px;margin-bottom:22px}
.oc-i svg{width:20px;height:20px}
.oc h3{font:700 22px/1.25 "Playfair Display",Georgia,serif;letter-spacing:0;margin:0 0 12px;color:var(--ink)}
.oc p{margin:0 0 22px;color:var(--muted);font-size:15px;line-height:1.7}
.oc-go{margin-top:auto;display:inline-flex;align-items:center;gap:8px;color:var(--or);font:700 12.5px Inter,sans-serif;letter-spacing:.1em}
.oc-go svg{width:15px;height:15px;transition:transform .25s}
.oc:hover .oc-go svg{transform:translateX(4px)}

/* details popup */
.sm{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:20px;background:#1f2a3a73;animation:sm-fade .25s both}
.sm-box{position:relative;width:min(560px,100%);max-height:90vh;overflow:auto;background:#fffdf9;border-radius:16px;padding:32px;
  box-shadow:0 40px 80px -30px #0008;animation:sm-up .35s cubic-bezier(.2,.7,.2,1) both}
.sm-x{position:absolute;top:14px;right:16px;width:34px;height:34px;border:0;border-radius:50%;background:var(--tint);color:var(--ink);font-size:22px;line-height:1;cursor:pointer}
.sm-x:hover{background:var(--p1)}
.sm-box h3{font:700 28px/1.2 "Playfair Display",Georgia,serif;letter-spacing:0;margin:0 0 12px}
.sm-over{margin:0 0 22px;color:var(--muted);line-height:1.7}
.sm-box h4{font:700 12px Inter,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--or);margin:0 0 12px}
.sm-box ul{list-style:none;margin:0 0 26px;padding:0;display:grid;gap:10px}
.sm-box li::before{content:"";display:inline-block;width:14px;height:3px;border-radius:2px;background:var(--or);margin-right:10px;vertical-align:middle}
@keyframes sm-fade{from{opacity:0}}
@keyframes sm-up{from{opacity:0;transform:translateY(24px) scale(.98)}}

@media (max-width:960px){.sx-grid{grid-template-columns:1fr 1fr}}
@media (max-width:620px){.sx-grid{grid-template-columns:1fr}.sm-box{padding:26px 22px}}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONS = {
  car: svg(<><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></>),
  plane: svg(<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />),
  users: svg(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>),
  bus: svg(<><path d="M8 6v6M15 6v6M2 12h19.6" /><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /><circle cx="7" cy="18" r="2" /><path d="M9 18h5" /><circle cx="16" cy="18" r="2" /></>),
  pin: svg(<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>),
  brief: svg(<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>),
  cap: svg(<><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>),
  heart: svg(<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" />),
  compass: svg(<><circle cx="12" cy="12" r="10" /><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z" /></>),
};

const ARROW = svg(<path d="M5 12h14M13 6l6 6-6 6" />);

// [icon, title, card text, overview, key features]
const SERVICES = [
  ["car", "Outstation Cabs", "One-way and round trips to cities, forests and temples, planned around your schedule.",
    "Travel between cities in comfort with an experienced driver who knows the routes. Choose one-way drops or round trips and we take care of permits and timings.",
    ["One-way and round-trip fares", "Experienced, verified drivers", "Clean AC cars, SUVs and vans", "Fixed fare quoted in writing"]],
  ["plane", "Airport Transfers", "On-time pick-up and drop at Nagpur airport, any hour of the day or night.",
    "Start and end your journey without stress. Your driver tracks your arrival time and waits for you, so you are never left searching for a ride.",
    ["Flight-time tracking", "Meet and greet on request", "Available 24/7", "Fixed airport fares"]],
  ["users", "Tempo Traveller and Vans", "Comfortable group travel for families, friends and tours, with room for everyone.",
    "Ideal for pilgrimages, family trips and group outings. Spacious, air-conditioned vans keep everyone together on the road.",
    ["12 to 17 seat options", "Push-back seats and AC", "Generous luggage space", "Great for long tours"]],
  ["bus", "Bus Rental", "Mini and full-size coaches for weddings, tours and large groups.",
    "Move big groups in one go. Our coaches come with experienced drivers and can be booked for a day trip or a multi-day tour.",
    ["25 to 45 seater coaches", "Experienced bus drivers", "Multi-day trip support", "Special group fares"]],
  ["pin", "Local City Rental", "A car with a driver by the hour or for the full day within the city.",
    "Meetings, shopping and errands without worrying about parking or directions. Pick a package and use the car as you need it.",
    ["4 hour, 8 hour and full-day packages", "Wait-and-return trips", "Meeting and shopping runs", "Clear charges for extra hours"]],
  ["brief", "Corporate Travel", "Monthly vehicles, staff transport and visitor pick-ups for companies.",
    "A dependable travel partner for your business. We handle daily staff movement, client pick-ups and events with the same trusted vehicles and drivers.",
    ["Monthly contracts", "Monthly invoicing", "Dedicated vehicles and drivers", "Priority booking"]],
  ["cap", "School and College Trips", "Safe, supervised transport for picnics, tours and campus events.",
    "Parents and teachers can relax. Well-kept buses and careful drivers make every trip safe and organised.",
    ["Verified, experienced drivers", "Well-maintained buses", "Trip coordinator on request", "Group pricing"]],
  ["heart", "Weddings and Events", "Bridal cars, guest vehicles and full fleets for your function.",
    "From the baraat to the guest shuttles, we schedule and dispatch every vehicle so your event runs on time.",
    ["Decorated bridal cars", "Guest shuttles and coaches", "Fleet scheduling on the day", "On-ground coordinator"]],
  ["compass", "Holiday Tour Packages", "Stays, sightseeing and transfers bundled into one simple price.",
    "Pick a destination and we plan the rest: travel, hotel and sightseeing. Every package can be customised to your dates and budget.",
    ["Pench, Tadoba, Kanha and more", "Customisable itineraries", "Hotel stay and transfers", "One written quotation"]],
];

const TINTS = [["var(--p1)", "var(--or)"], ["var(--p2)", "var(--ink)"], ["var(--p6)", "var(--or)"]];

export default function Services() {
  const [open, setOpen] = useState(null);
  const s = open === null ? null : SERVICES[open];

  // Close with the Escape key and stop the page scrolling behind the popup
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="services" className="sx">
      <style>{CSS}</style>
      <div className="wrap">
        <div className="sx-head rv">
          <span className="sx-eyebrow">What we offer</span>
          <h2 className="sx-title">Our Core Services</h2>
          <p className="sx-sub">Click any card to explore the details and key features of each service.</p>
        </div>

        <div className="sx-grid">
          {SERVICES.map(([icon, title, text], i) => {
            const [bg, fg] = TINTS[i % 3];
            return (
              <button key={title} type="button" className="oc rv" style={{ transitionDelay: `${(i % 3) * 0.08}s` }} onClick={() => setOpen(i)}>
                <span className="oc-i" style={{ background: bg, color: fg }}>{ICONS[icon]}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="oc-go">VIEW DETAILS {ARROW}</span>
              </button>
            );
          })}
        </div>
      </div>

      {s && (
        <div className="sm" onClick={() => setOpen(null)}>
          <div className="sm-box" role="dialog" aria-modal="true" aria-labelledby="sm-title" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="sm-x" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <span className="oc-i" style={{ background: TINTS[open % 3][0], color: TINTS[open % 3][1] }}>{ICONS[s[0]]}</span>
            <h3 id="sm-title">{s[1]}</h3>
            <p className="sm-over">{s[3]}</p>
            <h4>Key features</h4>
            <ul>{s[4].map((f) => <li key={f}>{f}</li>)}</ul>
            <div className="row">
              <a className="btn" href="#enquiry" onClick={() => setOpen(null)}>Request a quote</a>
              <button type="button" className="btn line" onClick={() => setOpen(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}