import { useEffect, useState } from "react";
export default function AnimatedNumber({ value, duration = 800 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = value / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= value) { setN(value); clearInterval(id); }
      else setN(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [value, duration]);
  return <>{n}</>;
}