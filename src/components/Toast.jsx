export default function Toast({ message }) {
  return <div id="toast" className={message ? "on" : ""} role="status" aria-live="polite">{message}</div>;
}
