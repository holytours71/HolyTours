import { useState } from "react";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import Destinations from "./components/Destinations";
import Events from "./components/Events";
import WhyUs from "./components/WhyUs";
import Enquiry from "./components/Enquiry";

import Cta from "./components/Cta";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Toast from "./components/Toast";
import Loader from "./components/Loader";
import useReveal from "./hooks/useReveal";
import useToast from "./hooks/useToast";
import { go } from "./utils/helpers";

export default function App() {
  const [minSeats, setMinSeats] = useState(0);
  const [details, setDetails] = useState("");
  const [toast, notify] = useToast();
  useReveal();

  const startQuote = (text, message) => {
    setDetails(text);
    notify(message);
    go("enquiry");
  };

  return (
    <>
      <Loader />
      <TopBar />
      <Header />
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
      <Footer />
      <WhatsAppButton />
      <Toast message={toast} />
    </>
  );
}
