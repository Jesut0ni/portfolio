import Link from "next/link";
import type { ComponentProps } from "react";

/** Other websites open in a new tab. Pages on this site open in the same one. */
export function SmartLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  if (href.startsWith("http")) return <a href={href} target="_blank" rel="noopener" {...props} />;
  return <Link href={href} {...props} />;
}
