import { useState } from "react";
import { TRIPS } from "../data/siteData";
import { today } from "../utils/helpers";

export default function SearchBox({ onSearch }) {
  const [trip, setTrip] = useState(0);
  const [group, setGroup] = useState("0");

  return (
    <div className="sbox in d4">
      <h2>Find your vehicle</h2>
      <div className="ttabs" role="group" aria-label="Trip type">
        {TRIPS.map((t, i) => (
          <button key={t} type="button" className="tt" aria-pressed={i === trip} onClick={() => setTrip(i)}>{t}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); onSearch(+group); }}>
        <div className="fg">
          <div className="f"><label htmlFor="from">Pick-up location</label><input id="from" defaultValue="Nagpur" required /></div>
          {trip < 3 && (
            <div className="f"><label htmlFor="to">Destination</label><input id="to" placeholder="e.g. Pench, Tadoba, Jabalpur" /></div>
          )}
          <div className="h"><label htmlFor="date">Date</label><input type="date" id="date" defaultValue={today()} required /></div>
          <div className="h"><label htmlFor="time">Time</label><input type="time" id="time" defaultValue="09:00" /></div>
          <div className="f">
            <label htmlFor="grp">Group size</label>
            <select id="grp" value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="0">Any size</option>
              <option value="4">1 to 4 people</option>
              <option value="7">5 to 7 people</option>
              <option value="17">8 to 17 people</option>
              <option value="60">18 or more people</option>
            </select>
          </div>
        </div>
        <button className="btn" type="submit">Search vehicles</button>
      </form>
    </div>
  );
}
