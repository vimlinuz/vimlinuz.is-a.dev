import { Wordmark } from "../components/Wordmark";
import ExternalLink from "../components/ExternalLink";
import Page from "../components/Page";
import Image from "next/image";
import Contact from "../components/Contact";
import { contributions, github } from "../links";
export const metadata = { title: "About" };
export default function About() {
  return (
    <Page>
      <div className="flex items-center gap-3.5 border-b border-line pb-6 text-sm/[1.6] wide:gap-[18px] wide:pb-8">
        <Image
          className="w-[46px] rounded-full outline outline-offset-2 outline-white/22 wide:w-14"
          src="/vimlinuz.png"
          width={56}
          height={56}
          alt=""
        />
        <h1 className="text-2xl/[1.6]">
          <ExternalLink href={github} className="block">
            <Wordmark />
          </ExternalLink>
        </h1>
      </div>
      <div className="mt-8 max-w-[66ch] space-y-4 wide:mt-11">
        <p className="text-base/[1.6] text-ink">
          I’m currently a BSc CSIT student working toward becoming a
          systems programmer. My favorite way to learn is to pick something I
          do every day on Linux and see if I can build a tool for it.
        </p>
        <p>
          I like staying in my editor when I write. So I built{" "}
          <ExternalLink className="text-aqua" href={github + "/mdwatch"}>
            mdwatch
          </ExternalLink>
          , a Rust tool that refreshes a Markdown preview in my browser every
          time I save. For switching projects, I wrote{" "}
          <ExternalLink className="text-aqua" href={github + "/tmux-sm"}>
            tmux-sm
          </ExternalLink>
          . I can type part of a directory name and jump straight into a tmux
          session there.
        </p>
        <p>
          I have a soft spot for low-level software and anything that keeps my
          hands on the keyboard. I’d like to say it’s for efficiency, but
          honestly, I’m just terrible with a mouse.
        </p>
      </div>
      <div className="mt-8 grid gap-8 wide:mt-11 wide:grid-cols-2 wide:gap-10">
        <section>
          <h2>Interests</h2>
          <ul className="space-y-2 text-base/[1.6] text-ink">
            {[
              "Systems programming",
              "Operating systems",
              "Rust",
              "Linux and NixOS",
              "Developer tooling",
              "Open-source software",
            ].map((item) => (
              <li
                className="before:mr-2.5 before:inline-block before:size-[7px] before:rounded-full before:bg-aqua before:align-middle even:before:bg-lavender nth-3:before:bg-coral"
                key={item}
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Currently</h2>
          <p>
            I’m learning how language models work, from attention in
            Transformers to fine-tuning pretrained models with PyTorch. One of
            my experiments is{" "}
            <ExternalLink className="text-aqua" href={github + "/wordpilot"}>
              wordpilot
            </ExternalLink>
            , an autocomplete tool trained on the complete works of Shakespeare.
          </p>
        </section>
      </div>
      <section className="mt-8 max-w-[66ch] space-y-4 wide:mt-11">
        <h2>Open source</h2>
        <p>
          I maintain mdwatch in Nixpkgs and have packaged plugins for Neovim
          and tmux. I also fixed a small but confusing detail in{" "}
          <ExternalLink
            className="text-aqua"
            href="https://github.com/noctalia-dev/noctalia/pull/5225"
          >
            Noctalia’s network menu
          </ExternalLink>
          . When Wi-Fi is off, it now says so instead of telling you there
          are no networks nearby.
        </p>
        <ExternalLink
          className="block text-aqua hover:text-lavender"
          href={contributions}
        >
          View GitHub contributions ↗
        </ExternalLink>
      </section>
      <section className="mt-8 border-t border-line pt-4 wide:mt-11">
        <h2>Contact</h2>
        <p className="mb-5 max-w-[66ch]">
          Want to talk about Linux, Rust, or something you’re building?
          I prefer Discord.
        </p>
        <Contact full />
      </section>
    </Page>
  );
}
