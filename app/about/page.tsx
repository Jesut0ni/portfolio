import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { Rich } from "@/components/Rich";
import { about, profile } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function About() {
  const { leadership, education } = about;
  return (
    <div className="w sec">
      <div className="ab">
        <h1>{about.title}</h1>
        <div className="bio">
          {about.paragraphs.map((text) => (
            <p key={text}>
              <Rich text={text} />
            </p>
          ))}
        </div>
        <div className="act">
          <a className="btn" href={profile.cv} target="_blank" rel="noopener">
            View my CV
          </a>
          <Link className="more" href="/experience">
            What I did in each role <ArrowIcon />
          </Link>
        </div>
        <h2>Leadership</h2>
        <ul>
          <li>
            <b>{leadership.name}</b>
            <i>{leadership.role}</i>
            <p>{leadership.text}</p>
          </li>
        </ul>
        <h2>Education</h2>
        <ul>
          <li>
            <b>{education.name}</b>
            <i>{education.school}</i>
          </li>
        </ul>
        <h2>Certifications</h2>
        <ul className="certs">
          {about.certifications.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
