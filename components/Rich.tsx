import { SmartLink } from "./SmartLink";

/** Renders ==highlights== and [links](/to) inside text from lib/content.ts. */
export function Rich({
  text,
  highlight = "mark",
}: {
  text: string;
  highlight?: "mark" | "accent";
}) {
  return text.split(/(==.+?==|\[.+?\]\(.+?\))/).map((part, i) => {
    if (part.startsWith("==")) {
      const words = part.slice(2, -2);
      return highlight === "accent" ? (
        <em key={i}>{words}</em>
      ) : (
        <span key={i} className="hl">
          {words}
        </span>
      );
    }
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link)
      return (
        <SmartLink key={i} href={link[2]}>
          <u>{link[1]}</u>
        </SmartLink>
      );
    return part;
  });
}
