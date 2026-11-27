import { useEffect, useState } from "react";
import Logo from "./Logo";

const LINKS = [["services", "Services"], ["fleet", "Fleet"], ["destinations", "Destinations"], ["events", "Events"], ["why", "Why us"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={scrolled ? "s" : ""}>
      <div className="wrap">
        <Logo />
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="nav" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {LINKS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a className="btn" href="#enquiry">Get a quote</a>
        </nav>
      </div>
    </header>
  );
}
