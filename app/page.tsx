import { Wordmark } from "./components/Wordmark";
import Image from "next/image";
import Contact from "./components/Contact";
import NixWebring from "./components/NixWebring";

export default function Home() {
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
      <div>
        <h1 className="mb-3 text-[2rem]/[1.6]">
          <Wordmark />
        </h1>
        <h2 className="mb-0">Hey, I&apos;m Santosh.</h2>
      </div>
      <p className="max-w-prose text-base/[26px] text-pretty">
        I’m a developer from Nepal interested in systems programming, Linux, and
        open source. I build tools in Rust, contribute to Nixpkgs, and spend an
        unreasonable amount of time configuring my computer.
      </p>
      <Contact />
      <NixWebring />
    </main>
  );
}
