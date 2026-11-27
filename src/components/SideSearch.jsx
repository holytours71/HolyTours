import { useEffect, useState } from "react";
import { TRIPS } from "../data/siteData";
import { today } from "../utils/helpers";

// The panel opens by itself only on very wide screens, where it does not cover the page.
// On smaller screens it starts as a slim tab on the right edge; tap it to open.
// Change OPEN_FROM (in px) if you want it open on smaller screens too.
const OPEN_FROM = 1500;
const WIDE = `(min-width:${OPEN_FROM}px)`;

export default function SideSearch({ onSearch }) {
  const [open, setOpen] = useState(false);
  const [trip, setTrip] = useState(0);
  const [group, setGroup] = useState("0");

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    setOpen(mq.matches);
    const on = (e) => setOpen(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    onSearch(+group);
    if (!window.matchMedia(WIDE).matches) setOpen(false); // get out of the way of the results
  };

  return (
    <aside className={`ss${open ? " open" : ""}`} aria-label="Find a vehicle">
      <button type="button" className="ss-tab" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Find vehicle"}
      </button>
      <form className="ss-panel" onSubmit={submit}>
        <h2>Find your vehicle</h2>
        <div className="g">
          <label htmlFor="ss-trip">Trip type</label>
          <select id="ss-trip" value={trip} onChange={(e) => setTrip(+e.target.value)}>
            {TRIPS.map((t, i) => <option key={t} value={i}>{t}</option>)}
          </select>
        </div>
        <div className="g">
          <label htmlFor="ss-from">Pick-up</label>
          <input id="ss-from" defaultValue="Nagpur" required />
        </div>
        {trip < 3 && (
          <div className="g">
            <label htmlFor="ss-to">Destination</label>
            <input id="ss-to" placeholder="e.g. Pench, Tadoba" />
          </div>
        )}
        <div className="ss-row g">
          <div><label htmlFor="ss-date">Date</label><input id="ss-date" type="date" defaultValue={today()} required /></div>
          <div><label htmlFor="ss-time">Time</label><input id="ss-time" type="time" defaultValue="09:00" /></div>
        </div>
        <div className="g">
          <label htmlFor="ss-grp">Group size</label>
          <select id="ss-grp" value={group} onChange={(e) => setGroup(e.target.value)}>
            <option value="0">Any size</option>
            <option value="4">1 to 4 people</option>
            <option value="7">5 to 7 people</option>
            <option value="17">8 to 17 people</option>
            <option value="60">18 or more</option>
          </select>
        </div>
        <button className="btn" type="submit">Search vehicles</button>
      </form>
    </aside>
  );
}