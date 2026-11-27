import SectionHead from "./SectionHead";
import { FAQS } from "../data/siteData";

export default function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead title="Frequently asked questions" style={{ justifyContent: "center", textAlign: "center" }} />
        <div className="faq rv">
          {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
