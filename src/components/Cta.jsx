import { CONTACT } from "../data/siteData";

export default function Cta() {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <h2 className="rv">Talk to our trip desk</h2>
        <p className="rv">Call or WhatsApp us on {CONTACT.phone} any time, day or night.</p>
        <a className="btn rv" href="#enquiry">Request a quote</a>
      </div>
    </section>
  );
}
