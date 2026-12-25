import ExternalLink from "../components/ExternalLink";
import Page from "../components/Page";
import Image from "next/image";
import { github } from "../links";
export const metadata = { title: "Uses" };
const config = github + "/nixos";
const setup: Record<string, [string, string, string, string?][]> = {
  System: [
    [
      "❄",
      "NixOS",
      "I can rebuild my Linux system from a single configuration.",
      "https://nixos.org/",
    ],
    [
      "⌘",
      "Nix Flakes",
      "Pinned dependencies and a separate development shell for each project.",
      config + "/blob/HEAD/flake.nix",
    ],
    [
      "⌂",
      "Home Manager",
      "Manages my dotfiles, shell environment, and user services.",
      "https://github.com/nix-community/home-manager",
    ],
    [
      "◫",
      "Niri",
      "A scrollable tiling Wayland compositor for navigating windows by keyboard.",
      "https://github.com/YaLTeR/niri",
    ],
  ],
  Development: [
    [
      "✎",
      "Neovim",
      "My daily editor for code and notes.",
      "https://neovim.io/",
    ],
    [
      "⊟",
      "tmux",
      "Persistent sessions and quick project switching with tmux-sm.",
      github + "/tmux-sm",
    ],
    [
      "▣",
      "Nushell",
      "Lets me filter and sort structured data right in the shell.",
      "https://www.nushell.sh/",
    ],
    [
      "⎇",
      "Git",
      "I keep my projects and system configuration under version control.",
      "https://git-scm.com/",
    ],
    [
      "⚙",
      "Rust",
      "My go-to language for CLI tools, local servers, and systems experiments.",
      "https://rust-lang.org/",
    ],
  ],
  Hardware: [
    ["▱", "Laptop", "Lenovo IdeaPad 3 15ITL6"],
    ["▦", "Processor", "11th Gen Intel Core i5-1155G7"],
    ["▤", "Memory", "16 GB RAM"],
    ["▥", "Storage", "512 GB NVMe SSD"],
  ],
  Appearance: [
    ["Aa", "Fonts", "JetBrains Mono for technical details, Inter for reading."],
    [
      "◐",
      "Color scheme",
      "Midnight navy with lavender, turquoise, and coral accents.",
    ],
    [
      "▧",
      "Wallpaper",
      "My desktop wallpaper and Niri panel.",
      config + "/blob/HEAD/docs/screenshots.md",
    ],
    [
      "➣",
      "Cursor theme",
      "Night Diamond, a cursor theme I packaged for NixOS.",
      "https://github.com/NixOS/nixpkgs/pull/445728",
    ],
  ],
};
export default function Uses() {
  return (
    <Page
      title="Uses"
      intro="The operating system, editor, hardware, and small aesthetic details I rely on every day."
    >
      <ExternalLink
        className="mt-4 mb-9 flex w-fit items-center gap-2 border border-white/13 bg-panel px-4 py-2 text-[13px] font-medium text-ink hover:border-lavender hover:bg-lavender/6 hover:text-lavender"
        href={config}
      >
        <svg
          className="size-4 fill-none stroke-current stroke-[1.7] text-lavender [stroke-linejoin:round]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M2 19V5h7l3 3h9v3M2 19l4-8h17l-4 8Z" />
        </svg>
        NixOS config on GitHub ↗
      </ExternalLink>
      <div className="overflow-hidden rounded-[14px] border border-white/10 bg-panel p-[9px]">
        <Image
          className="h-auto w-full rounded-lg"
          src="/desk.webp"
          alt="Illustration of a dark desk with a code editor open"
          width={1376}
          height={768}
          sizes="(max-width: 830px) 94vw, 772px"
          preload
        />
      </div>
      {Object.entries(setup).map(([title, items]) => (
        <section className="mt-8 wide:mt-11" key={title}>
          <h2>{title}</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-white/10 bg-panel">
            {items.map(([icon, name, description, href]) => {
              const content = (
                <>
                  <span
                    className="w-[21px] flex-none text-center text-lg/[22px] text-aqua group-even:text-lavender"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <div>
                    <h3 className="text-base/6">{name}</h3>
                    {description}
                  </div>
                  {href && (
                    <span className="ml-auto" aria-hidden="true">
                      ↗
                    </span>
                  )}
                </>
              );
              return (
                <li
                  className="group text-sm/[22px] *:flex *:gap-2.5 *:p-3.5 wide:*:gap-3.5 wide:*:px-5 wide:*:py-[15px]"
                  key={name}
                >
                  {href ? (
                    <ExternalLink className="hover:bg-white/2" href={href}>
                      {content}
                    </ExternalLink>
                  ) : (
                    <div>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Page>
  );
}
