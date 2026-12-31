import localFont from "next/font/local";
import Script from "next/script";
import { config, github, profile, webring } from "../data/portfolio";
import Navigation from "./Navigation";
import "./globals.css";
const display = localFont({
  src: "./type/newsreader.woff2",
  variable: "--display",
  weight: "200 800",
});
const sans = localFont({
  src: "./type/dm-sans.woff2",
  variable: "--sans",
  weight: "100 1000",
});
export const metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: profile.name + " · " + profile.handle,
    template: "%s · " + profile.handle,
  },
  description: profile.summary,
  openGraph: { images: profile.avatar },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + sans.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap row">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <div className="row">
              <a href={github}>GitHub</a>
              <a href={profile.source}>Site source</a>
              <a href={config}>NixOS config</a>
            </div>
            <nav className="row" aria-label="Nix Webring">
              {webring.map(([name, url]) => (
                <a key={name} href={url}>
                  {name}
                </a>
              ))}
            </nav>
          </div>
        </footer>
        <Script src="/oneko/oneko.js" data-cat="/oneko/oneko.gif" />
      </body>
    </html>
  );
}
