import { useEffect, useState } from "react";
import Logo from "./Logo";

// [link, label]   "/page" opens a separate page, "#..." scrolls to a section of the Home page
const LINKS = [
  ["/about", "About us"],
  ["/services", "Services"],
  ["/fleet", "Fleet"],
   ["/tours", "Tours"],
  ["/contact", "Contact"],
];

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
          {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="btn" href="/#enquiry">Get a quote</a>
        </nav>
      </div>
    </header>
  );
}