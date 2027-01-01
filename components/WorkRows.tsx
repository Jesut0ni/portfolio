"use client";

import { useRef, useState } from "react";
import { companies } from "@/lib/content";
import { Art } from "./Art";
import { ArrowIcon, OutIcon } from "./Icons";
import { SmartLink } from "./SmartLink";

/** Hovering or focusing a row shows its picture. Clicking the picture opens that row. */
export function WorkRows() {
  const [active, setActive] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  return (
    <>
      <div className="stage" aria-hidden="true" onClick={() => links.current[active]?.click()}>
        {companies.map((c, i) => (
          <Art key={c.slug} name={c.art} decorative className={i === active ? "on" : ""} />
        ))}
      </div>
      <ul className="rows">
        {companies.map((c, i) => (
          <li
            key={c.slug}
            className={i === active ? "rw on" : "rw"}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <Art name={c.art} decorative />
            <b>
              <SmartLink
                className="go2"
                href={c.story ? `/work/${c.slug}` : c.site.href}
                ref={(el) => {
                  links.current[i] = el;
                }}
              >
                {c.name}
                {c.badge && (
                  <small>
                    {"\u00a0 "}({c.badge})
                  </small>
                )}
              </SmartLink>
              {c.story && (
                <SmartLink
                  className="site"
                  href={c.site.href}
                  aria-label={`${c.name}, ${c.site.label}`}
                  title={c.site.label}
                >
                  <OutIcon />
                </SmartLink>
              )}
            </b>
            <span className="ro">
              <i>{c.role}</i>
              {c.summary}
            </span>
            <span className="d">{c.dates || `On ${c.site.label}`}</span>
            <ArrowIcon />
          </li>
        ))}
      </ul>
    </>
  );
}
