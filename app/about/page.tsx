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
        <div>
          <h1 className="font-semibold tracking-[-0.3px] text-ink text-base/[26px] wide:text-lg/[26px]">
            Santosh Shrestha{" "}
            <ExternalLink
              className="inline-block font-mono text-[13px]/[1.6] font-normal text-aqua hover:text-lavender"
              href={github}
            >
              @vimlinuz
            </ExternalLink>
          </h1>
          Nepal · BSc CSIT student
        </div>
      </div>
      <div className="mt-8 max-w-[66ch] space-y-4 wide:mt-11">
        <p className="text-base/[1.6] text-ink">
          I’ve always been curious about what happens between pressing a key and
          seeing bytes land on disk. That curiosity drew me to Linux and
          eventually led me to write my own systems tools.
        </p>
        <p>
          When I’m not studying for my BSc CSIT degree, I enjoy building
          command-line utilities in Rust, refining my NixOS configuration, and
          finding ways to do more from the keyboard.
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
            Exploring deep learning and NLP, learning how modern language models
            work, experimenting with Transformers, attention mechanisms, and
            fine-tuning pretrained models using PyTorch.
          </p>
        </section>
      </div>
      <section className="mt-8 max-w-[66ch] space-y-4 wide:mt-11">
        <h2>Open source</h2>
        <p>
          I maintain packages in Nixpkgs, including my Markdown previewer,
          mdwatch. I also contribute fixes to tools I use, from desktop controls
          in Noctalia to plugins for my editor.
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
