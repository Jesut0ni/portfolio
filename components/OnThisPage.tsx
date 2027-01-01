"use client";

import { useEffect, useState } from "react";

export function OnThisPage({ sections }: { sections: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const update = () => {
      const passed = sections.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 180,
      );
      setCurrent((passed.at(-1) ?? sections[0]).id);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav className="toc" aria-label="On this page">
      {sections.map(({ id, title }) => (
        <a key={id} href={`#${id}`} className={id === current ? "on" : undefined}>
          {title}
        </a>
      ))}
    </nav>
  );
}
