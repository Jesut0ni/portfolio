import { profile } from "@/lib/content";

export function Footer() {
  const { links } = profile;
  return (
    <footer id="contact">
      <div className="w">
        <div className="ft">
          <h2>Have a product worth building? Let’s talk.</h2>
          <div>
            <p>I’m also open to consulting and freelance product work.</p>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <div className="ico">
              <a href={links.linkedin}>LinkedIn</a>
              <a href={links.github}>GitHub</a>
              <a href={links.x}>X</a>
              <a href={links.instagram}>Instagram</a>
            </div>
          </div>
        </div>
        <div className="end">
          <b>{profile.name}</b>
          <span>made in Lagos</span>
        </div>
      </div>
    </footer>
  );
}
