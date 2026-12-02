import { useState } from "react";
import Hero from "./Hero";
import Services from "./Services";
import Fleet from "./Fleet";
import Destinations from "./Destinations";
import Events from "./Events";
import WhyUs from "./WhyUs";
import Enquiry from "./Enquiry";
import Cta from "./Cta";
import useReveal from "../hooks/useReveal";
import { go } from "../utils/helpers";

// The Home page: exactly the same sections and order as before.
export default function Home({ notify }) {
  const [minSeats, setMinSeats] = useState(0);
  const [details, setDetails] = useState("");
  useReveal();

  const startQuote = (text, message) => {
    setDetails(text);
    notify(message);
    go("enquiry");
  };

  return (
    <main id="top">
      <Hero onSearch={(seats) => { setMinSeats(seats); go("fleet"); }} />
      <Services />
      <Fleet minSeats={minSeats} setMinSeats={setMinSeats} onQuote={startQuote} />
      <Destinations onQuote={startQuote} />
      <Events />
      <WhyUs />
      <Enquiry details={details} setDetails={setDetails} notify={notify} />
      <Cta />
    </main>
  );
}