import { money } from "../utils/helpers";

export default function VehicleCard({ vehicle: v, index, onQuote }) {
  return (
    <article className="card" style={{ animationDelay: `${index * 55}ms` }}>
      <div className="ph" style={{ "--c": `var(--p${(index % 6) + 1})` }}>
        <span className="mark" />
        {v.img && <img src={v.img} alt={v.n} />}
        <span className="tag">{v.t}</span>
        <b>{v.n}</b>
      </div>
      <div className="body">
        <div className="specs"><span>{v.s} seats</span><span>AC</span><span>Driver included</span></div>
        <div className="price">
          <div><small>From</small><b>{money(v.r)}</b><small>per km</small></div>
          <button className="btn" onClick={() => onQuote(`Interested in ${v.n}`, `Quote request started for ${v.n}.`)}>Get quote</button>
        </div>
      </div>
    </article>
  );
}
