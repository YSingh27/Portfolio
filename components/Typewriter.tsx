"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ text, speed = 70 }: { text: string; speed?: number }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return (
    <span aria-label={text}>
      <span aria-hidden>{shown}</span>
      <span className="cursor" aria-hidden>_</span>
    </span>
  );
}
