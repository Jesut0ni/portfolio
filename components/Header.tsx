"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/content";
import { LagosClock } from "./LagosClock";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#writing", label: "Writing" },
  { href: "/about", label: "About" },
];

export function Header() {
  const path = usePathname();
  const current =
    path === "/about" ? "About" : path.startsWith("/work") || path === "/experience" ? "Work" : "";

  return (
    <header className="top">
      <div className="w">
        <Link className="name" href="/">
          {profile.name}
        </Link>
        <nav aria-label="Main">
          {links.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              aria-current={label === current ? (path === "/about" ? "page" : "true") : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="rt">
          <ThemeToggle />
          <LagosClock />
        </div>
      </div>
    </header>
  );
}
