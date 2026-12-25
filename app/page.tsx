import { Wordmark } from "./components/Wordmark";
import Image from "next/image";
import { connection } from "next/server";
import { randomInt } from "node:crypto";
import quotes from "../data/quotes.json";
import NixWebring from "./components/NixWebring";

export default async function Home() {
  await connection();
  const { author, quote } = quotes[randomInt(quotes.length)];

  return (
    <main className="mx-auto flex w-full max-w-[840px] flex-1 flex-col items-center justify-center gap-6 px-5 py-10 text-center wide:gap-8 wide:px-6 wide:py-12">
      <Image
        className="w-28 rounded-full outline outline-offset-2 outline-white/22 wide:w-32"
        src="/vimlinuz.png"
        alt="Santosh Shrestha"
        width={128}
        height={128}
        preload
      />
      <h1 className="text-[2rem]/[1.6]">
        <Wordmark />
      </h1>
      <p className="max-w-prose text-base/[26px] text-pretty">
        Hey there, I’m Santosh, a developer from Nepal interested in systems
        programming, Linux, and open source. I build tools in Rust, contribute
        to Nixpkgs, and spend an unreasonable amount of time configuring my
        computer.
      </p>
      <figure className="max-w-[54ch] space-y-2 text-balance">
        <p className="text-xs text-lavender">
          Somewhere in a conversation, this stuck.
        </p>
        <blockquote className="text-[15px]/6 text-ink italic">
          “{quote}”
        </blockquote>
        <figcaption className="font-mono text-[13px] text-muted">
          <span aria-hidden="true">{"///"}</span>{" "}
          {author}
        </figcaption>
      </figure>
      <NixWebring />
    </main>
  );
}
