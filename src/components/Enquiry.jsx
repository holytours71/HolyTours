import { useState } from "react";
import { SERVICE_OPTIONS } from "../data/siteData";
import { today } from "../utils/helpers";

/* All styles for this section live here, so this one file is enough. */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap");
section#enquiry.eq{position:relative;overflow:hidden;padding:88px 0;color:#fff;
  background:radial-gradient(700px 380px at 8% 0%,#f6c9451c,transparent 70%),linear-gradient(135deg,#10171f 0%,#1b2630 55%,#26302f 100%)}
.eq-grid{display:grid;grid-template-columns:.95fr 1.05fr;gap:64px;align-items:center}
.eq-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border:1px solid #f6c94559;border-radius:99px;
  background:#ffffff0a;color:var(--yl);font:700 11.5px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.eq h2{margin:18px 0 0;color:#fff;font:700 clamp(32px,4.2vw,46px)/1.1 "Playfair Display",Georgia,serif;letter-spacing:-.01em}
.eq-lead{margin:18px 0 0;max-width:480px;color:#b9c0c8;font-size:17px;line-height:1.7}
.eq-list{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:14px}
.eq-list li{display:flex;gap:12px;align-items:center;color:#e6eaee;font-size:15px}
.eq-list svg{flex:none;width:20px;height:20px;color:var(--yl)}

/* glass form card */
.eq-card{padding:28px;border:1px solid #ffffff24;border-radius:28px;color-scheme:dark;
  background:linear-gradient(145deg,#ffffff12,#ffffff06);
  box-shadow:0 0 0 12px #ffffff08,0 40px 80px -34px #000c}
.eq-fields{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.eq-full{grid-column:1/-1}
.eq-card label{display:block;margin:0 0 6px;color:#aab3bc;font:600 12.5px Inter,sans-serif}
.eq-card input,.eq-card select,.eq-card textarea{width:100%;padding:11px 13px;border:1px solid #ffffff26;border-radius:10px;
  background:#ffffff0d;color:#fff;font:400 15px Inter,sans-serif;transition:border-color .2s,box-shadow .2s,background .2s}
.eq-card textarea{min-height:96px;resize:vertical}
.eq-card ::placeholder{color:#7f8a95}
.eq-card select option{background:#1b2630;color:#fff}
.eq-card input:focus,.eq-card select:focus,.eq-card textarea:focus{outline:0;border-color:var(--yl);background:#ffffff14;box-shadow:0 0 0 3px #f6c94533}
.eq-card .btn{width:100%;margin-top:18px}
@media (max-width:960px){.eq-grid{grid-template-columns:1fr;gap:44px}}
@media (max-width:560px){section#enquiry.eq{padding:60px 0}.eq-fields{grid-template-columns:1fr}.eq-card{padding:22px 18px}}
`;

const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" /><path d="m8 12.5 3 3 5-6" />
  </svg>
);

const empty = () => ({ name: "", phone: "", service: SERVICE_OPTIONS[0], date: today() });

export default function Enquiry({ details, setDetails, notify }) {
  const [form, setForm] = useState(empty());
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // TODO: send `form` and `details` to your backend, email service or WhatsApp API here.
    notify("Thank you. This is a demo, so no enquiry was sent.");
    setForm(empty());
    setDetails("");
  };

  return (
    <section id="enquiry" className="eq">
      <style>{CSS}</style>
      <div className="wrap eq-grid">
        <div className="rv">
          <span className="eq-badge">Quick enquiry</span>
          <h2>Quick enquiry and custom quote</h2>
          <p className="eq-lead">
            Need a custom itinerary or several vehicles? Share your plan and our team will call you back.
          </p>
          <ul className="eq-list">
            <li>{CHECK}Multi-vehicle and event quotes</li>
            <li>{CHECK}Reply from our trip desk</li>
            <li>{CHECK}Written quotation before you pay</li>
          </ul>
        </div>

        <form className="eq-card rv" style={{ transitionDelay: ".12s" }} onSubmit={submit}>
          <div className="eq-fields">
            <div><label htmlFor="nm">Your name</label><input id="nm" value={form.name} onChange={set("name")} required /></div>
            <div><label htmlFor="ph">Mobile or WhatsApp</label><input id="ph" type="tel" value={form.phone} onChange={set("phone")} required /></div>
            <div className="eq-full">
              <label htmlFor="sv">Service needed</label>
              <select id="sv" value={form.service} onChange={set("service")}>
                {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="eq-full"><label htmlFor="dt">Travel date</label><input id="dt" type="date" value={form.date} onChange={set("date")} /></div>
            <div className="eq-full">
              <label htmlFor="tr">Trip details</label>
              <textarea id="tr" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Route, number of people, special requests" />
            </div>
          </div>
          <button className="btn" type="submit">Send enquiry</button>
        </form>
      </div>
    </section>
  );
}