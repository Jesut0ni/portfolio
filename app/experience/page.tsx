import type { Metadata } from "next";
import Link from "next/link";
import { Boxes } from "@/components/Boxes";
import { ArrowIcon } from "@/components/Icons";
import { SmartLink } from "@/components/SmartLink";
import { companies, otherRoles } from "@/lib/content";

export const metadata: Metadata = { title: "Experience" };

export default function Experience() {
  return (
    <div className="w xp">
      <Link className="back" href="/#work">
        Back to work
      </Link>
      <h1>What I did in each role</h1>
      <p className="in">
        I started in customer support, co-founded a healthtech startup, and have worked in product
        ever since. Here’s what I worked on, and what changed because of it.
      </p>
      {companies.map((c) => (
        <section key={c.slug} className="jb">
          <p className="dt">{c.dates}</p>
          <div>
            <h2>
              {c.name}
              {c.badge && (
                <small>
                  {"\u00a0 "}({c.badge})
                </small>
              )}
            </h2>
            <p className="rl">{c.role}</p>
            <p className="ld">{c.lead}</p>
            {c.work && <Boxes items={c.work} />}
            {c.story ? (
              <Link className="more" href={`/work/${c.slug}`}>
                Read the {c.name} story <ArrowIcon />
              </Link>
            ) : (
              <SmartLink className="more" href={c.site.href}>
                See {c.name} on {c.site.label} <ArrowIcon />
              </SmartLink>
            )}
          </div>
        </section>
      ))}
      {otherRoles.map((r) => (
        <section key={r.name} className="jb">
          <p className="dt">{r.dates}</p>
          <div>
            <h2>{r.name}</h2>
            <p className="rl">{r.role}</p>
            <Boxes items={r.work} />
          </div>
        </section>
      ))}
    </div>
  );
}
