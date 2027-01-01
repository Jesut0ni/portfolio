import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Boxes } from "@/components/Boxes";
import { OnThisPage } from "@/components/OnThisPage";
import { Rich } from "@/components/Rich";
import { companies } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

const stories = companies.filter((c) => c.story);
const toId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const company = stories.find((c) => c.slug === slug);
  return company ? { title: company.name, description: company.lead } : {};
}

export default async function Story({ params }: Props) {
  const { slug } = await params;
  const index = stories.findIndex((c) => c.slug === slug);
  const company = stories[index];
  if (!company?.story) notFound();

  const { story } = company;
  const next = stories[(index + 1) % stories.length];
  const sections = story.sections.map((s) => ({ ...s, id: toId(s.title) }));

  return (
    <div className="w cs">
      <OnThisPage
        sections={[
          { id: "overview", title: "Overview" },
          { id: "did", title: "What I worked on" },
          ...sections.map(({ id, title }) => ({ id, title })),
        ]}
      />
      <article>
        <div id="overview">
          <Link className="back" href="/#work">
            Back to work
          </Link>
          <h1>{story.title}</h1>
          <dl className="meta">
            <dt>Role</dt>
            <dd>{story.role}</dd>
            <dt>When</dt>
            <dd>{company.dates}</dd>
            <dt>Result</dt>
            <dd>
              <Rich text={story.result} />
            </dd>
          </dl>
        </div>
        <div className="fr">
          <Art name={company.art} />
        </div>
        <section id="did">
          <h2>What I worked on</h2>
          <p>{company.lead}</p>
          {company.work && <Boxes items={company.work} />}
        </section>
        {sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.title}</h2>
            <p>
              <Rich text={s.text} />
            </p>
          </section>
        ))}
        <Link className="next" href={`/work/${next.slug}`}>
          Next<b>{next.name}</b>
        </Link>
      </article>
    </div>
  );
}
