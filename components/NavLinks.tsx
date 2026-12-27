"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const studies = usePathname().startsWith("/self-studies");
  return (
    <nav className="site-nav" aria-label="Main">
      <Link href="/#timeline">Timeline</Link>
      <Link href="/#archive">Works</Link>
      <Link href="/self-studies/" aria-current={studies ? "page" : undefined}>Self studies</Link>
      <Link href="/#help">Ask for help</Link>
    </nav>
  );
}
