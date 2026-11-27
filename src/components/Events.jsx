import SectionHead from "./SectionHead";
import { EVENTS } from "../data/siteData";

export default function Events() {
  return (
    <section className="dark" id="events">
      <div className="wrap">
        <SectionHead title="Weddings and events" text="Planning a function with many guests? We schedule, dispatch and manage the whole fleet.">
          <a className="btn" href="#enquiry">Plan your event</a>
        </SectionHead>
        <div className="ev">
          {EVENTS.map(([title, text], i) => (
            <div key={title} className="e rv" style={{ transitionDelay: `${i * 0.08}s` }}>
              <h3>{title}</h3><p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
