import Image from "next/image";
import Contact from "./components/Contact";
import NixWebring from "./components/NixWebring";

export default function Home() {
  return (
    <main className="wrap home">
      <div className="portrait">
        <Image
          src="/vimlinuz.png"
          alt="Santosh Shrestha"
          width={128}
          height={128}
          preload
        />
      </div>
      <div>
        <h1 className="brand gradient">vimlinuz</h1>
        <h2>Hey, I&apos;m Santosh.</h2>
      </div>
      <p>
        I’m a developer from Nepal interested in systems programming, Linux, and
        open source. I build tools in Rust, contribute to Nixpkgs, and spend an
        unreasonable amount of time configuring my computer.
      </p>
      <Contact />
      <NixWebring />
    </main>
  );
}
