import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import { site } from "@/content/site";
import NavLinks from "@/components/NavLinks";
import CurrentYear from "@/components/CurrentYear";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font-hanken" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex" });

export const metadata: Metadata = {
  title: { default: `${site.artistName} — ${site.disciplines}`, template: `%s | ${site.artistName}` },
  description: `Portfolio of ${site.artistName}: ${site.disciplines.toLowerCase()}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${plex.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="wrap">
          <header className="site-header">
            <Link className="site-name" href="/">{site.artistName}</Link>
            <NavLinks />
          </header>

          <main id="main">{children}</main>

          <footer className="site-footer mono">
            <p className="muted">© <CurrentYear buildYear={new Date().getFullYear()} /> {site.artistName}</p>
            <nav aria-label="Elsewhere">
              {site.instagram && <a href={site.instagram}>Instagram</a>}
              <Link href="/self-studies/">Self studies</Link>
              <Link href="/#help">Ask for help</Link>
            </nav>
          </footer>
        </div>
      </body>
    </html>
  );
}
