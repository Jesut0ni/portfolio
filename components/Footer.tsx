import { profile } from "@/lib/content";
import { SmartLink } from "./SmartLink";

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
              <SmartLink href={links.linkedin}>LinkedIn</SmartLink>
              <SmartLink href={links.github}>GitHub</SmartLink>
              <SmartLink href={links.x}>X</SmartLink>
              <SmartLink href={links.instagram}>Instagram</SmartLink>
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
