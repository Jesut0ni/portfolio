import Image from "next/image";
import Link from "next/link";
import { Art } from "@/components/Art";
import { Greeting } from "@/components/Greeting";
import {
  ArrowIcon,
  EmailIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  NoteArrow,
  XIcon,
} from "@/components/Icons";
import { PhotoStack } from "@/components/PhotoStack";
import { Rich } from "@/components/Rich";
import { SmartLink } from "@/components/SmartLink";
import { WorkRows } from "@/components/WorkRows";
import { intro, milestones, profile, projects, skills, writing } from "@/lib/content";

export default function Home() {
  const { links } = profile;
  const [featured, ...otherProjects] = projects;
  const [latest, ...articles] = writing;

  return (
    <>
      <div className="w hero">
        <div>
          <div className="hi">
            <Greeting />
            <PhotoStack />
          </div>
          <h1>
            <Rich text={profile.headline} highlight="accent" />
          </h1>
          <div className="say">
            {intro.map(({ text, note }) => (
              <p key={text}>
                <Rich text={text} />
                {note && (
                  <span className="note">
                    <NoteArrow />
                    <span>
                      <b>{note.value}</b>
                      <i>{note.label}</i>
                    </span>
                  </span>
                )}
              </p>
            ))}
          </div>
          <p className="fine">Numbers in green are team wins I helped make happen.</p>
          <div className="go">
            <a className="btn" href="#contact">
              Let’s work together <ArrowIcon />
            </a>
            <a className="more" href={profile.cv} target="_blank" rel="noopener">
              View my CV
            </a>
            <a className="more" href="#work">
              See my work
            </a>
          </div>
          <div className="ico">
            <a href={`mailto:${profile.email}`}>
              <EmailIcon />
              Email
            </a>
            <SmartLink href={links.linkedin}>
              <LinkedInIcon />
              LinkedIn
            </SmartLink>
            <SmartLink href={links.github}>
              <GitHubIcon />
              GitHub
            </SmartLink>
            <SmartLink href={links.x} aria-label="X">
              <XIcon />
            </SmartLink>
            <SmartLink href={links.instagram}>
              <InstagramIcon />
              Instagram
            </SmartLink>
          </div>
        </div>
      </div>

      <section className="sec section-tight" id="work">
        <div className="w">
          <h2>Where I’ve worked</h2>
          <WorkRows />
          <Link className="more" href="/experience">
            What I did in each role <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="sec" id="projects">
        <div className="w">
          <h2>Things I’ve built and shipped</h2>
          <div className="feat">
            <div>
              <h3>{featured.name}</h3>
              <p>{featured.text}</p>
              <SmartLink className="btn" href={featured.href}>
                Visit {featured.name}
              </SmartLink>
            </div>
            <div className="cover" style={{ background: featured.color }}>
              {featured.image && (
                <Image
                  {...featured.image}
                  sizes="(max-width: 820px) 100vw, 600px"
                  alt={`Screenshot of ${featured.name}`}
                />
              )}
            </div>
          </div>
          <div className="cards">
            {otherProjects.map((project) => (
              <SmartLink key={project.name} href={project.href}>
                {project.image && (
                  <div className="cover" style={{ background: project.color }}>
                    <Image
                      {...project.image}
                      sizes="(max-width: 820px) 100vw, 480px"
                      alt={`Screenshot of ${project.name}`}
                    />
                  </div>
                )}
                {project.art && (
                  <div className="cover flat">
                    <Art name={project.art} />
                  </div>
                )}
                <div className="tx">
                  <h3>{project.name}</h3>
                  <p className="tag">{project.tagline}</p>
                  <p>{project.text}</p>
                </div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" id="skills">
        <div className="w">
          <h2>Building with AI, shipping like a product manager</h2>
          <p className="lead">
            Most of my recent work lives in AI: agent infrastructure, document understanding, and
            putting models to work on problems people actually have.
          </p>
          <div className="sg">
            {skills.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <b>{skill.name}</b>
                      <span>{skill.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2>Along the way</h2>
          <div className="pins">
            {milestones.map((m) => (
              <div key={m.title} className="pin">
                <h3>{m.title}</h3>
                <i>{m.detail}</i>
                {m.text && (
                  <p>
                    <Rich text={m.text} />
                  </p>
                )}
                {m.items && (
                  <ul>
                    {m.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec section-tight" id="writing">
        <div className="w">
          <h2>Writing and press</h2>
          <SmartLink className="latest" href={latest.href}>
            <div className="yr" aria-hidden="true">
              {latest.year}
            </div>
            <div>
              <h3>{latest.title}</h3>
              <span>My latest, on {latest.source}</span>
            </div>
          </SmartLink>
          <ul className="wr">
            {articles.map((a) => (
              <li key={a.href}>
                <SmartLink href={a.href}>
                  <b>{a.title}</b>
                  <span>{a.source}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
