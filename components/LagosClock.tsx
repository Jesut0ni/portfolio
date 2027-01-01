"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  hour: "2-digit",
  minute: "2-digit",
});

export function LagosClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(`Lagos ${format.format(new Date())}`);
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);

  return <span className="clock">{time}</span>;
}
