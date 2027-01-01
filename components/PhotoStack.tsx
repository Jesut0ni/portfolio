"use client";

import Image from "next/image";
import { useState } from "react";

export function PhotoStack() {
  const [swapped, setSwapped] = useState(false);

  return (
    <button
      type="button"
      className={swapped ? "stack sw" : "stack"}
      onClick={() => setSwapped(!swapped)}
      aria-label="Swap photos"
    >
      <Image
        src="/outdoors.jpg"
        width={600}
        height={750}
        sizes="150px"
        priority
        alt="Jesutoni outdoors, smiling, in a black shirt"
      />
      <Image
        src="/portrait.jpg"
        width={640}
        height={800}
        sizes="150px"
        priority
        alt="Jesutoni in a dark blazer and black roll-neck"
      />
    </button>
  );
}
