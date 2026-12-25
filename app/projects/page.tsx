import ExternalLink from "../components/ExternalLink";
import Page from "../components/Page";
import { github } from "../links";
export const metadata = { title: "Projects" };
const projects = [
  [
    "mdwatch",
    "A command-line tool to live-preview Markdown files in your browser.",
    "Rust",
    "Install",
    "#installation",
  ],
  ["tmux-sm", "A fuzzy popup for managing tmux sessions.", "Shell"],
  [
    "rmxt",
    "A recoverable alternative to the traditional rm command.",
    "Rust",
    "Docs",
    "#readme",
  ],
  ["crane-rs", "A self-hosted file-sharing server for local networks.", "Rust"],
  ["rustylens", "Browser-based image conversion using WebAssembly.", "Rust"],
  ["nmtui", "A terminal interface for NetworkManager.", "Rust"],
  [
    "nixos",
    "My personal reproducible NixOS and Home Manager configuration.",
    "Nix",
    "Flake setup",
    "#readme",
  ],
];
export default function Projects() {
  return (
    <Page
      title="Projects"
      intro="Small command-line utilities, terminal interfaces, and system configurations built for everyday use."
    >
      <div className="mt-7 mb-9 grid gap-4 wide:mt-10 wide:mb-12 wide:grid-cols-2">
        {projects.map(([name, description, language, extra, anchor]) => {
          const url = github + "/" + name;
          return (
            <article
              className="flex flex-col overflow-hidden rounded-[14px] border border-white/10 bg-panel p-5 hover:border-lavender/40 last:odd:col-span-full max-[371px]:p-4"
              key={name}
            >
              <h2 className="mb-1 text-base/6">{name}</h2>
              <p className="mb-4 flex-1 text-sm/[22px]">{description}</p>
              <div className="flex items-center gap-4 border-t border-line pt-3 text-[13px] max-[371px]:gap-2">
                <span className="mr-auto flex items-center gap-2.5 font-mono">
                  <span
                    className={`size-2.5 rounded-full ${language === "Rust" ? "bg-coral" : language === "Nix" ? "bg-lavender" : "bg-[#03dac6]"}`}
                  />
                  {language}
                </span>
                {extra && (
                  <ExternalLink href={url + anchor}>{extra}</ExternalLink>
                )}
                <ExternalLink
                  className="text-aqua hover:text-lavender"
                  href={url}
                  aria-label={name + " on GitHub"}
                >
                  GitHub ↗
                </ExternalLink>
              </div>
            </article>
          );
        })}
      </div>
      <ExternalLink className="text-sm" href={github + "?tab=repositories"}>
        View all repositories on GitHub ↗
      </ExternalLink>
    </Page>
  );
}
