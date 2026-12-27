import Link from "next/link";
import { Fragment } from "react";

// Renders plain text with inline links written as [label](/path/) or [label](https://...).
// Internal paths use <Link>; external links open in a new tab.
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        const [, label, href] = m;
        return href.startsWith("/") ? (
          <Link key={i} href={href}>{label}</Link>
        ) : (
          <a key={i} href={href} target="_blank" rel="noopener">{label}</a>
        );
      })}
    </>
  );
}

export const stripLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
