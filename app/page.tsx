import Link from "next/link";
import { connection } from "next/server";
import { randomInt } from "node:crypto";
import { LuArrowRight, LuArrowDown, LuMonitor } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { profile, quotes, github, captures } from "../data/portfolio";
import Catalog from "./Catalog";
import Contact from "./Contact";
export default async function Home() {
  await connection();
  const { author, quote } = quotes[randomInt(quotes.length)];
  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: "url(/nixos/" + captures[0][0] + ".webp)" }}
      >
        <div className="wrap">
          <h1>{profile.name}</h1>
          <p>{profile.summary}</p>
          <div className="row">
            <a className="cta" href="#work">
              View projects <LuArrowDown aria-hidden="true" />
            </a>
            <a href={github}>
              <SiGithub aria-hidden="true" /> GitHub
            </a>
          </div>
          <Link className="credit" href="/uses">
            <LuMonitor aria-hidden="true" /> My Niri desktop{" "}
            <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <div className="wrap">
        <section id="work">
          <div className="row heading">
            <h2>Selected projects</h2>
            <Link href="/projects">
              All projects <LuArrowRight aria-hidden="true" />
            </Link>
          </div>
          <Catalog selected />
        </section>
        <div className="split">
          <Contact />
          <figure>
            <blockquote>“{quote}”</blockquote>
            <figcaption>— {author}</figcaption>
          </figure>
        </div>
      </div>
    </>
  );
}
