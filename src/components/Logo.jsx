export default function Logo({ color }) {
  return (
    <a className="logo" href="#top" aria-label="Holy Tours and Travels home" style={color ? { color } : undefined}>
      <span className="mark" />
      <span><b>HOLY</b><small>TOURS &amp; TRAVELS</small></span>
    </a>
  );
}
