import SideSearch from "./SideSearch";

export default function Hero({ onSearch }) {
  return (
    <>
      <div className="hx">
        {/* Big logo on the right side, slowly rotating behind the text */}
        <div className="mark hx-big" aria-hidden="true" />

        <div className="wrap">
          <div className="hx-copy">
            <span className="pill in d1">Fixed fares. Verified drivers.</span>
            <h1 className="in d1">Cars, vans and buses for every journey from Nagpur.</h1>
            <p className="lead in d2">
              From airport pick-ups and wildlife weekends to weddings and company events,
              book a vehicle that fits your group and your budget.
            </p>
            <div className="row in d3">
              <a className="btn" href="#fleet">View fleet</a>
              <a className="btn line" href="#enquiry">Request a quote</a>
            </div>
            <div className="checks in d3">
              <span>Clean, serviced vehicles</span>
              <span>Punctual chauffeurs</span>
              <span>Written quotation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact booking panel fixed to the right edge. It floats above the page, nothing is moved. */}
      <SideSearch onSearch={onSearch} />
    </>
  );
}