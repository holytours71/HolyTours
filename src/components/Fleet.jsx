import { useState } from "react";
import SectionHead from "./SectionHead";
import VehicleCard from "./VehicleCard";
import { CATEGORIES, VEHICLES } from "../data/siteData";

export default function Fleet({ minSeats, setMinSeats, onQuote }) {
  const [cat, setCat] = useState("All");
  const list = VEHICLES.filter((v) => (cat === "All" || v.c === cat) && v.s >= minSeats);
  const summary = list.length
    ? `${list.length} vehicles${minSeats ? ` for ${minSeats} or more passengers` : ""}. Rates shown are sample per-km fares.`
    : "No vehicle matches that group size. Send an enquiry for a custom arrangement.";

  return (
    <section id="fleet" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead title="Our fleet" text={summary}>
          <div className="tabs" role="group" aria-label="Filter by vehicle type">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className="tab" aria-pressed={c === cat} onClick={() => { setCat(c); setMinSeats(0); }}>
                {c}
              </button>
            ))}
          </div>
        </SectionHead>
        <div className="grid">
          {list.map((v, i) => <VehicleCard key={v.n} vehicle={v} index={i} onQuote={onQuote} />)}
        </div>
      </div>
    </section>
  );
}
