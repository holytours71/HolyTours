import Logo from "./Logo";
import { CONTACT } from "../data/siteData";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div>
            <div style={{ marginBottom: 14 }}><Logo color="var(--ink)" /></div>
            <p style={{ margin: 0, maxWidth: "36ch" }}>Car, van and bus rental for individuals, companies and events in Nagpur and beyond.</p>
          </div>
          <div><h3>Services</h3><a href="#services">Outstation cabs</a><a href="#services">Airport transfers</a><a href="#fleet">Vans and buses</a><a href="#events">Events</a></div>
          <div><h3>Company</h3><a href="#destinations">Destinations</a><a href="#why">Why us</a><a href="#enquiry">Get a quote</a></div>
          <div><h3>Contact</h3><a href="#contact">{CONTACT.phone}</a><a href="#contact">{CONTACT.email}</a><a href="#contact">{CONTACT.city}</a></div>
        </div>
        <div className="legal"><span>© 2026 Holy Tours &amp; Travels. Demo website with sample data.</span><span>Terms and privacy</span></div>
      </div>
    </footer>
  );
}
