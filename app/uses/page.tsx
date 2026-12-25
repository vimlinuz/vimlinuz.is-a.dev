import SetupIcon, { type SetupIconName } from "./SetupIcon";
import ExternalLink from "../components/ExternalLink";
import Page from "../components/Page";
import DesktopGallery from "./DesktopGallery";
import { github } from "../links";
export const metadata = { title: "Uses" };
const config = github + "/nixos";
const setup: Record<string, [SetupIconName, string, string, string?][]> = {
  System: [
    [
      "nix",
      "NixOS",
      "I can rebuild my Linux system from a single configuration.",
      "https://nixos.org/",
    ],
    [
      "nix",
      "Nix Flakes",
      "Pinned dependencies and a separate development shell for each project.",
      config + "/blob/HEAD/flake.nix",
    ],
    [
      "home",
      "Home Manager",
      "Manages my dotfiles, shell environment, and user services.",
      "https://github.com/nix-community/home-manager",
    ],
    [
      "niri",
      "Niri",
      "A scrollable tiling Wayland compositor for navigating windows by keyboard.",
      "https://github.com/YaLTeR/niri",
    ],
  ],
  Development: [
    [
      "neovim",
      "Neovim",
      "My daily editor for code and notes.",
      "https://neovim.io/",
    ],
    [
      "tmux",
      "tmux",
      "Persistent sessions and quick project switching with tmux-sm.",
      github + "/tmux-sm",
    ],
    [
      "nushell",
      "Nushell",
      "Lets me filter and sort structured data right in the shell.",
      "https://www.nushell.sh/",
    ],
    [
      "git",
      "Git",
      "I keep my projects and system configuration under version control.",
      "https://git-scm.com/",
    ],
    [
      "rust",
      "Rust",
      "My go-to language for CLI tools, local servers, and systems experiments.",
      "https://rust-lang.org/",
    ],
  ],
  Hardware: [
    ["laptop", "Laptop", "Lenovo IdeaPad 3 15ITL6"],
    ["cpu", "Processor", "11th Gen Intel Core i5-1155G7"],
    ["memory", "Memory", "16 GB RAM"],
    ["storage", "Storage", "512 GB NVMe SSD"],
  ],
  Appearance: [
    [
      "fonts",
      "Fonts",
      "JetBrains Mono for technical details, Inter for reading.",
    ],
    [
      "palette",
      "Color scheme",
      "Midnight navy with lavender, turquoise, and coral accents.",
    ],
    [
      "wallpaper",
      "Wallpaper",
      "My desktop wallpaper and Niri panel.",
      config + "/blob/HEAD/docs/screenshots.md",
    ],
    [
      "cursor",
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
        <SetupIcon name="github" />
        NixOS config on GitHub ↗
      </ExternalLink>
      <DesktopGallery />
      {Object.entries(setup).map(([title, items]) => (
        <section className="mt-8 wide:mt-11" key={title}>
          <h2>{title}</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-white/10 bg-panel">
            {items.map(([icon, name, description, href]) => {
              const content = (
                <>
                  <SetupIcon name={icon} />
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
