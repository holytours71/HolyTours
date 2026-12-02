import { useState } from "react";
import useReveal from "../hooks/useReveal";
import { CONTACT } from "../data/siteData";

/* Contact page. All styles live in this file, so this one file is enough. */
const WHATSAPP_NUMBER = ""; // your number with country code, no + or spaces, e.g. "919876543210" (empty = WhatsApp asks who to send to)
const SOCIAL = { instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/" }; // put your real pages here

/* Demo photo for the arch. Replace with your own link or `${import.meta.env.BASE_URL}images/contact.jpg` */
const ARCH_PHOTO = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=70";

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,700&display=swap");
.cnt h1,.cnt h2,.cnt h3{font-family:"Playfair Display",Georgia,serif;letter-spacing:-.01em}
.cnt-wrap{width:100%;max-width:1180px;margin:0 auto;padding:0 24px;position:relative}
.cnt-label{display:block;margin-bottom:12px;color:var(--or);font:700 12px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase}
.cnt-sec{padding:80px 0}
.cnt-title{margin:0 0 10px;font-size:clamp(26px,3.4vw,38px);font-weight:700;line-height:1.15}
.cnt-sub{margin:0;color:var(--muted);line-height:1.75}

/* hero (dark) */
.cnt-hero{padding:80px 0;color:#fff;overflow:hidden;
  background:radial-gradient(700px 380px at 90% 0%,#f6c9451f,transparent 70%),linear-gradient(135deg,#10171f 0%,#1b2630 55%,#26302f 100%)}
.cnt-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.cnt-hero .cnt-label{color:var(--yl)}
.cnt-hero h1{margin:0;font-size:clamp(42px,6vw,70px);font-weight:700;line-height:1.05;color:#fff}
.cnt-hero h1 span{color:var(--yl)}
.cnt-hero p{max-width:480px;margin:20px 0 0;color:#b9c0c8;font-size:17px;line-height:1.75}
.cnt-arch-box{display:flex;justify-content:flex-end}
.cnt-arch{position:relative;width:min(100%,320px);height:380px;overflow:hidden;border-radius:160px 160px 20px 20px;
  background:linear-gradient(145deg,var(--p1),var(--p2));box-shadow:0 40px 60px -34px #000a;animation:cnt-float 7s ease-in-out infinite}
.cnt-arch::before{content:"";position:absolute;inset:0;background:var(--logo) center/40% no-repeat;opacity:.25}
.cnt-arch img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .9s}
.cnt-arch:hover img{transform:scale(1.07)}
@keyframes cnt-float{50%{transform:translateY(-8px)}}

/* contact information: 3 equal cards */
.cnt-info{padding:80px 0 0;background:var(--bg)}
.cnt-info-head{margin-bottom:30px}
.cnt-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.cnt-card{display:flex;align-items:center;gap:18px;min-height:110px;padding:24px;border:1px solid var(--line);border-radius:16px;background:#fffdf9;
  color:inherit;text-decoration:none;box-shadow:0 20px 36px -32px #1f2a3a88;transition:transform .3s,border-color .3s,box-shadow .3s}
a.cnt-card:hover{transform:translateY(-5px);border-color:var(--or);box-shadow:0 28px 40px -28px #1f2a3a99}
.cnt-ico{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:14px;background:linear-gradient(145deg,#1b2630,#26302f);color:var(--yl);
  transition:transform .4s,background .3s,color .3s}
a.cnt-card:hover .cnt-ico{transform:rotate(-8deg) scale(1.06);background:var(--or);color:#fff}
.cnt-ico svg{width:25px;height:25px}
.cnt-card > div{min-width:0}
.cnt-card h3{margin:0 0 3px;font:700 16px Inter,sans-serif;letter-spacing:0}
.cnt-card small{display:block;color:var(--muted);font-size:13px}
.cnt-card b{display:block;margin-top:5px;color:var(--ink);font:700 14.5px Inter,sans-serif;word-break:break-word}

/* form + location: two equal-height cards */
.cnt-main{padding:30px 0 80px;background:var(--bg)}
.cnt-layout{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:stretch}
.cnt-box{display:flex;flex-direction:column;padding:34px;border-radius:20px}
.cnt-form-box{color:#fff;background:radial-gradient(500px 260px at 90% 0%,#f6c9451f,transparent 70%),linear-gradient(145deg,#1b2630,#26302f);box-shadow:0 34px 56px -34px #10171fcc}
.cnt-form-box .cnt-title{color:#fff}
.cnt-form-box .cnt-sub{color:#b9c0c8;font-size:14.5px;margin-bottom:22px}
.cnt-form-box form{display:flex;flex-direction:column;flex:1}
.cnt-topics{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.cnt-topic{padding:8px 15px;border:1px solid #ffffff40;border-radius:99px;background:transparent;color:#dbe1e7;font:600 12.5px Inter,sans-serif;cursor:pointer;transition:all .25s}
.cnt-topic:hover{border-color:var(--yl);color:#fff}
.cnt-topic.on{background:var(--yl);border-color:var(--yl);color:#1b1400}
.cnt-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cnt-field.full{grid-column:1/-1}
.cnt-field input,.cnt-field textarea{width:100%;padding:14px 18px;border:1px solid #ffffff40;border-radius:12px;background:#ffffff0d;color:#fff;
  font:400 14.5px Inter,sans-serif;transition:border-color .2s,background .2s,box-shadow .2s}
.cnt-field textarea{min-height:130px;resize:vertical}
.cnt-field input::placeholder,.cnt-field textarea::placeholder{color:#aab3bc}
.cnt-field input:focus,.cnt-field textarea:focus{outline:0;border-color:var(--yl);background:#ffffff14;box-shadow:0 0 0 3px #f6c94533}
.cnt-submit{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:auto;padding:15px;border:0;border-radius:12px;
  background:var(--yl);color:#1b1400;font:700 15px Inter,sans-serif;cursor:pointer;transition:filter .2s,transform .25s}
.cnt-grid + .cnt-submit,.cnt-spacer{margin-top:20px}
.cnt-submit:hover{filter:brightness(.93);transform:translateY(-2px)}
.cnt-submit svg{width:18px;height:18px}
.cnt-note{display:block;margin-top:12px;color:#aab3bc;text-align:center;font-size:12.5px}

.cnt-loc-box{border:1px solid var(--line);background:#fffdf9;box-shadow:0 30px 50px -38px #1f2a3a77}
.cnt-loc-box .cnt-sub{margin-bottom:20px;font-size:14.5px}
.cnt-map{flex:1;min-height:260px;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:var(--tint)}
.cnt-map iframe{display:block;width:100%;height:100%;min-height:260px;border:0}
.cnt-social{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:22px;padding-top:22px;border-top:1px solid var(--line)}
.cnt-social h3{margin:0;font:700 16px Inter,sans-serif;letter-spacing:0}
.cnt-social-links{display:flex;gap:10px}
.cnt-social-links a{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:linear-gradient(145deg,#1b2630,#26302f);color:var(--yl);
  text-decoration:none;transition:transform .3s,background .3s,color .3s}
.cnt-social-links a:hover{transform:translateY(-4px);background:var(--or);color:#fff}
.cnt-social-links svg{width:19px;height:19px}

/* newsletter (dark) */
.cnt-news{padding:60px 0;color:#fff;
  background:radial-gradient(700px 380px at 90% 0%,#f6c9451f,transparent 70%),linear-gradient(135deg,#10171f 0%,#1b2630 55%,#26302f 100%)}
.cnt-news-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.cnt-news .cnt-title{color:#fff}
.cnt-news .cnt-sub{color:#b9c0c8}
.cnt-news form{display:flex;padding:6px;border-radius:14px;background:#fff}
.cnt-news input{flex:1;min-width:0;padding:13px 18px;border:0;border-radius:10px;background:transparent;color:#1b2630;font:400 15px Inter,sans-serif}
.cnt-news input:focus{outline:0}
.cnt-news button{flex:none;padding:13px 28px;border:0;border-radius:10px;background:var(--or);color:#fff;font:700 14.5px Inter,sans-serif;cursor:pointer;transition:filter .2s}
.cnt-news button:hover{filter:brightness(.92)}

@media (max-width:960px){
  .cnt-hero-grid,.cnt-layout,.cnt-news-grid{grid-template-columns:1fr}
  .cnt-hero-grid{gap:36px}
  .cnt-arch-box{justify-content:flex-start}
  .cnt-cards{grid-template-columns:1fr}
  .cnt-card{min-height:0}
}
@media (max-width:560px){
  .cnt-hero{padding:56px 0}
  .cnt-info{padding-top:60px}
  .cnt-main{padding-bottom:60px}
  .cnt-arch{width:240px;height:290px;border-radius:120px 120px 16px 16px}
  .cnt-box{padding:24px 18px}
  .cnt-grid{grid-template-columns:1fr}
  .cnt-field.full{grid-column:auto}
  .cnt-social{flex-direction:column;align-items:flex-start}
  .cnt-news form{flex-direction:column;gap:6px}
  .cnt-news button{width:100%}
}
@media (prefers-reduced-motion:reduce){
  .cnt-arch{animation:none}
}
`;

const svg = (children) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const ICONS = {
  phone: svg(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />),
  mail: svg(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>),
  pin: svg(<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>),
  chat: svg(<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />),
  send: svg(<path d="m22 2-7 20-4-9-9-4zM22 2 11 13" />),
  insta: svg(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>),
  fb: svg(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />),
};

const topics = ["Tour Packages", "Bus Rental", "Fleet Enquiry", "Corporate Travel", "Other"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: topics[0], message: "" });
  const [news, setNews] = useState("");
  useReveal();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Holy Tours!

Name: ${form.name || "-"}
Email: ${form.email || "-"}
Phone: ${form.phone || "-"}
Subject: ${form.subject}
Message: ${form.message || "-"}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  // No server needed: opens the visitor's email app with a ready message to you
  const subscribe = (e) => {
    e.preventDefault();
    const body = `Please add me to your travel updates list.\n\nEmail: ${news}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Travel updates")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="cnt">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="cnt-hero">
        <div className="cnt-wrap cnt-hero-grid">
          <div>
            <span className="cnt-label in d1">GET IN TOUCH</span>
            <h1 className="in d1">Contact <span>Us</span></h1>
            <p className="in d2">
              Have a question or planning a trip? We would love to hear from you. Get in touch with the Holy Tours team.
            </p>
          </div>

          <div className="cnt-arch-box in d2">
            <div className="cnt-arch">
              <img src={ARCH_PHOTO} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="cnt-info">
        <div className="cnt-wrap">
          <div className="cnt-info-head rv">
            <span className="cnt-label">CONTACT INFORMATION</span>
            <h2 className="cnt-title">We Are Here to Help You</h2>
            <p className="cnt-sub">Contact us for tour packages, vehicle enquiries, group travel and other travel-related questions.</p>
          </div>

          <div className="cnt-cards">
            <a className="cnt-card rv" href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}>
              <span className="cnt-ico">{ICONS.phone}</span>
              <div><h3>Call Us</h3><small>Speak with our travel team</small><b>{CONTACT.phone}</b></div>
            </a>

            <a className="cnt-card rv" style={{ transitionDelay: ".08s" }} href={`mailto:${CONTACT.email}`}>
              <span className="cnt-ico">{ICONS.mail}</span>
              <div><h3>Email Us</h3><small>Send us your travel enquiry</small><b>{CONTACT.email}</b></div>
            </a>

            <div className="cnt-card rv" style={{ transitionDelay: ".16s" }}>
              <span className="cnt-ico">{ICONS.pin}</span>
              <div><h3>Our Location</h3><small>Visit our office</small><b>{CONTACT.city}</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM + LOCATION */}
      <section className="cnt-main">
        <div className="cnt-wrap cnt-layout">

          {/* FORM CARD */}
          <div className="cnt-box cnt-form-box rv">
            <h2 className="cnt-title">Send Us a Message</h2>
            <p className="cnt-sub">Pick a topic, fill in your details and our team can assist you.</p>

            <form onSubmit={handleSubmit}>
              <div className="cnt-topics" role="group" aria-label="Enquiry topic">
                {topics.map((t) => (
                  <button key={t} type="button" className={`cnt-topic${form.subject === t ? " on" : ""}`}
                    onClick={() => setForm({ ...form, subject: t })}>{t}</button>
                ))}
              </div>

              <div className="cnt-grid">
                <div className="cnt-field">
                  <input type="text" name="name" placeholder="Your name *" aria-label="Your name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="cnt-field">
                  <input type="tel" name="phone" placeholder="Phone number *" aria-label="Phone number" value={form.phone} onChange={handleChange} required />
                </div>
                <div className="cnt-field full">
                  <input type="email" name="email" placeholder="Email (optional)" aria-label="Email" value={form.email} onChange={handleChange} />
                </div>
                <div className="cnt-field full">
                  <textarea name="message" rows="5" placeholder="Tell us about your travel plans... *" aria-label="Your message" value={form.message} onChange={handleChange} required />
                </div>
              </div>

              <div className="cnt-spacer" />
              <button type="submit" className="cnt-submit">Send on WhatsApp {ICONS.send}</button>
              <small className="cnt-note">Your message will open in WhatsApp for you to send.</small>
            </form>
          </div>

          {/* LOCATION + SOCIAL */}
          <div className="cnt-box cnt-loc-box rv" style={{ transitionDelay: ".12s" }}>
            <h2 className="cnt-title">Find Us on the Map</h2>
            <p className="cnt-sub">Visit our office or get directions from your location.</p>

            <div className="cnt-map">
              <iframe
                title="Holy Tours location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.city)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="cnt-social">
              <h3>Follow Us</h3>
              <div className="cnt-social-links">
                <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">{ICONS.insta}</a>
                <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">{ICONS.fb}</a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">{ICONS.chat}</a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="cnt-news">
        <div className="cnt-wrap cnt-news-grid">
          <div className="rv">
            <h2 className="cnt-title">Our Newsletter</h2>
            <p className="cnt-sub">Get travel updates, new tour packages and special offers from Holy Tours.</p>
          </div>

          <form className="rv" style={{ transitionDelay: ".12s" }} onSubmit={subscribe}>
            <input type="email" placeholder="Enter your email" aria-label="Email for newsletter" value={news} onChange={(e) => setNews(e.target.value)} required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}