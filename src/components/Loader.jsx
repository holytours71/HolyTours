import { useEffect, useState } from "react";

// Spinning logo shown for a moment when the website opens.
const SHOW_MS = 1200; // how long the loader stays (milliseconds)

export default function Loader() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHide(true), SHOW_MS);       // start fade out
    const t2 = setTimeout(() => setGone(true), SHOW_MS + 700);  // remove from page
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;
  return (
    <div id="load" className={hide ? "off" : ""} aria-hidden="true">
      <div className="mark" />
    </div>
  );
}