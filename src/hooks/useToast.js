import { useRef, useState } from "react";

export default function useToast(ms = 3400) {
  const [message, setMessage] = useState("");
  const timer = useRef();
  const notify = (text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), ms);
  };
  return [message, notify];
}
