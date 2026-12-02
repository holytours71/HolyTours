import { useEffect, useRef, useState } from "react";

// Page addresses. Any other address is the Home page.
const ROUTES = {
  "/about": "about",
  "/services": "services",
  "/fleet": "fleet",
  "/tours": "tours",
  "/contact": "contact",
};

const clean = (p) => p.replace(/\/+$/, "") || "/";

const read = () =>
  typeof window !== "undefined" ? ROUTES[clean(window.location.pathname)] || "home" : "home";

export default function useRoute() {
  const [route, setRoute] = useState(read);
  const first = useRef(true);

  useEffect(() => {
    const sync = () => setRoute(read());

    const go = (url) => {
      window.history.pushState({}, "", url);
      sync();
    };

    // Menu and button links change the page without reloading it
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank") return;
      const href = a.getAttribute("href");

      if (ROUTES[clean(href)]) {
        // page links: /about, /services, /fleet, /tours, /contact
        e.preventDefault();
        go(clean(href));
      } else if (read() !== "home" && (href.startsWith("#") || href.startsWith("/#"))) {
        // a Home section link (#events, /#enquiry ...) clicked on another page: open Home, then scroll to it
        e.preventDefault();
        go(href.startsWith("#") ? "/" + href : href);
      }
    };

    window.addEventListener("popstate", sync); // browser back and forward buttons
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // After the page changes: other pages open at the top, Home scrolls to the section in the link (if any)
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (first.current) {
      first.current = false;
      if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
      return;
    }
    if (route === "home" && id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
    else window.scrollTo(0, 0);
  }, [route]);

  return route;
}