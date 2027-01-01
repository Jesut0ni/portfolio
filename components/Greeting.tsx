"use client";

import { useEffect, useRef, useState } from "react";
import { greetings } from "@/lib/content";

export function Greeting() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      if (paused.current || document.hidden) return;
      setLeaving(true);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % greetings.length);
        setLeaving(false);
      }, 260);
    }, 2400);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, []);

  return (
    <p
      id="hi"
      className={leaving ? "hand out" : "hand"}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <span>{greetings[index]}</span>
      <i className="cm">, </i>
      <b>I’m Jesutoni</b>
    </p>
  );
}
