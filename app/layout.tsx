import ExternalLink from "./components/ExternalLink";
import Script from "next/script";
import type { Metadata } from "next";
import { inter, mono, script } from "./fonts";
import Header from "./components/Header";
import { github, email, ring } from "./links";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vimlinuz.is-a.dev"),
  title: { default: "Santosh Shrestha · vimlinuz", template: "%s · vimlinuz" },
  description:
    "Santosh Shrestha, a developer from Nepal building Rust tools and contributing to Nixpkgs.",
  openGraph: { images: "/vimlinuz.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[inter.variable, mono.variable, script.variable].join(" ")}
    >
      <body className="flex min-h-svh flex-col bg-[linear-gradient(135deg,#0f0f23,#1a1a2e_52%,#16213e)] font-sans text-[15px]/[1.6] text-muted scheme-dark before:pointer-events-none before:fixed before:inset-0 before:bg-[url(/stars.svg)] before:bg-size-[100%_100%] before:opacity-55 motion-safe:before:animate-twinkle">
        <Header />
        {children}
        <footer className="border-t border-line text-sm/[1.6]">
          <div className="mx-auto flex max-w-[840px] flex-col-reverse items-center justify-between gap-4 px-5 py-6 wide:flex-row wide:px-6">
            <span>© {new Date().getFullYear()} Santosh Shrestha</span>
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-[13px] font-medium wide:gap-5"
            >
              <ExternalLink href={github}>GitHub</ExternalLink>
              <a href={"mailto:" + email}>Email</a>
              <ExternalLink href={github + "/vimlinuz.is-a.dev"}>
                Website source
              </ExternalLink>
              <ExternalLink href={ring}>Nix Webring</ExternalLink>
            </nav>
          </div>
        </footer>
        <Script src="/oneko/oneko.js" data-cat="/oneko/oneko.gif" />
      </body>
    </html>
  );
}
