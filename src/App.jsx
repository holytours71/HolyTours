import Loader from "./components/Loader";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import ServicesPage from "./components/ServicesPage";
import FleetPage from "./components/FleetPage";
import ToursPage from "./components/ToursPage";
import ContactPage from "./components/ContactPage";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Toast from "./components/Toast";
import useRoute from "./hooks/useRoute";
import useToast from "./hooks/useToast";

export default function App() {
  const [toast, notify] = useToast();
  const route = useRoute(); // "home", "about", "services", "fleet", "tours", "contact"

  let page;
  if (route === "about") page = <About />;
  else if (route === "services") page = <ServicesPage />;
  else if (route === "fleet") page = <FleetPage />;
  else if (route === "tours") page = <ToursPage />;
  else if (route === "contact") page = <ContactPage />;
  else page = <Home notify={notify} />;

  return (
    <>
      <Loader />
      <TopBar />
      <Header />
      {page}
      <Footer />
      <WhatsAppButton />
      <Toast message={toast} />
    </>
  );
}