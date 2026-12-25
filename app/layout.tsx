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
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body
        className={[inter.variable, mono.variable, script.variable].join(" ")}
      >
        <Header />
        {children}
        <footer>
          <div className="wrap bar">
            <span>© {new Date().getFullYear()} Santosh Shrestha</span>
            <nav aria-label="Footer">
              <a href={github}>GitHub</a>
              <a href={"mailto:" + email}>Email</a>
              <a href={github + "/vimlinuz.is-a.dev"}>Website source</a>
              <a href={ring}>Nix Webring</a>
            </nav>
          </div>
        </footer>
        <Script src="/oneko/oneko.js" data-cat="/oneko/oneko.gif" />
      </body>
    </html>
  );
}
