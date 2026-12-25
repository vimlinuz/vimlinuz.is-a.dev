import Image from "next/image";
import ExternalLink from "../components/ExternalLink";
import Page from "../components/Page";
import { github } from "../links";

export const metadata = { title: "Projects" };

const projects = [
  {
    name: "mdwatch",
    description:
      "Preview Markdown in your browser as you write. Save your file and the page refreshes automatically.",
    language: "Rust",
    accent: "text-aqua",
    link: { label: "Install", anchor: "#installation" },
  },
  {
    name: "tmux-sm",
    description:
      "Find, preview, and switch tmux sessions from a fuzzy-search popup.",
    language: "Shell",
    accent: "text-[#78dbab]",
  },
  {
    name: "rmxt",
    description:
      "Move files to the trash from the command line and restore them when you need them.",
    language: "Rust",
    accent: "text-[#ff9989]",
    link: { label: "Docs", anchor: "#readme" },
  },
  {
    name: "crane-rs",
    description:
      "Share files across your local network with a self-hosted server and a web interface.",
    language: "Rust",
    accent: "text-[#8cc5ff]",
  },
  {
    name: "rustylens",
    description:
      "Convert images directly in your browser with Rust and WebAssembly.",
    language: "Rust",
    accent: "text-[#e4a7ee]",
  },
  {
    name: "nmtui",
    description:
      "Manage network connections from a terminal interface built around NetworkManager.",
    language: "Rust",
    accent: "text-[#f8c785]",
  },
  {
    name: "nixos",
    description:
      "My reproducible Linux setup, from system services to dotfiles, with NixOS and Home Manager.",
    language: "Nix",
    accent: "text-lavender",
    link: { label: "Flake setup", anchor: "#readme" },
  },
] as const;

type Project = (typeof projects)[number];

const symbols = {
  mdwatch: <path d="M3 5h18v14H3zM6 15V9l3 4 3-4v6m5-6v6m-2-2 2 2 2-2" />,
  rmxt: <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15m-9 7 3-3 3 3m-3-3v7" />,
  "crane-rs": <path d="M3 8h17l-4-4m5 12H4l4 4M20 8l-4 4M4 16l4-4" />,
  rustylens: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="9" r="1.5" />
      <path d="m4 18 5-5 3 3 5-6 4 5" />
    </>
  ),
  nmtui: (
    <path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 3v.5" />
  ),
};

function ProjectIcon({ name, accent }: Project) {
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center rounded-xl bg-current/8 ring-1 ring-current/15 ${accent}`}
      aria-hidden="true"
    >
      {name === "tmux-sm" || name === "nixos" ? (
        <Image
          src={name === "nixos" ? "/nix.svg" : "/icons/tmux.svg"}
          width={21}
          height={21}
          alt=""
        />
      ) : (
        <svg
          className="size-6 fill-none stroke-current"
          viewBox="0 0 24 24"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {symbols[name]}
        </svg>
      )}
    </span>
  );
}

function MarkdownPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative hidden w-[43%] self-stretch font-mono text-xs wide:block"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#4ecdc44d_1px,transparent_1px)] bg-size-[14px_14px] mask-radial-from-40%" />
      <div className="absolute top-[14%] left-[4%] w-[64%] -rotate-6 rounded-xl border border-lavender/25 bg-[#1e1d38] px-4 py-4 shadow-xl transition-transform motion-safe:group-hover:-translate-x-1">
        <div className="text-lavender"># Notes</div>
        <div className="mt-3">- [x] Build</div>
        <div>- [ ] Publish</div>
      </div>
      <div className="absolute right-[5%] bottom-[10%] w-[54%] rotate-3 rounded-xl border border-aqua/25 bg-[#18283b] p-4 font-sans text-ink shadow-xl transition-transform motion-safe:group-hover:translate-x-1">
        <div className="mb-2 border-b border-white/10 pb-1.5 text-base font-semibold">
          Notes
        </div>
        <div className="flex items-center gap-2">
          <span className="grid size-3 place-items-center rounded-[3px] bg-aqua text-[10px]/3 text-slate-950">
            ✓
          </span>{" "}
          Build
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="size-3 rounded-[3px] border border-muted" />
          Publish
        </div>
      </div>
    </div>
  );
}

const languageColor = {
  Rust: "bg-coral",
  Nix: "bg-lavender",
  Shell: "bg-aqua",
};

function ProjectCard({ project }: { project: Project }) {
  const url = github + "/" + project.name;
  const featured = project.name === "mdwatch";
  return (
    <article
      className={`group relative flex overflow-hidden rounded-2xl border border-white/10 bg-panel transition duration-200 hover:border-aqua/40 focus-within:border-aqua/60 motion-safe:hover:-translate-y-0.5 ${featured ? "col-span-full bg-linear-to-br from-aqua/8 to-lavender/5" : ""}`}
    >
      <div className="flex min-w-0 flex-1 flex-col p-5 wide:p-6">
        <div className="flex items-center gap-3">
          <ProjectIcon {...project} />
          <h2 className="mb-0 font-mono text-lg/6 font-medium">
            <ExternalLink
              href={url}
              aria-label={project.name + " on GitHub"}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:inset-ring-2 focus-visible:after:inset-ring-aqua"
            >
              {project.name}
            </ExternalLink>
          </h2>
          <svg
            aria-hidden="true"
            className="ml-auto size-5 fill-none stroke-current transition group-hover:text-aqua motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            viewBox="0 0 24 24"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M6 18 18 6M7 6h11v11" />
          </svg>
        </div>
        <p className="mt-4 mb-5 flex-1 text-sm/[22px] text-pretty">
          {project.description}
        </p>
        <div className="flex items-center gap-3 text-[13px]">
          <span className="mr-auto flex items-center gap-2 font-mono">
            <span
              className={`size-2 rounded-full ${languageColor[project.language]}`}
            />
            {project.language}
          </span>
          {"link" in project && (
            <ExternalLink
              className="relative z-10 px-1 py-1 text-aqua hover:underline"
              href={url + project.link.anchor}
            >
              {project.link.label} ↗
            </ExternalLink>
          )}
          <span className="flex items-center gap-1.5 py-1 text-ink">
            <Image src="/github.svg" alt="" width={14} height={14} />
            GitHub
          </span>
        </div>
      </div>
      {featured && <MarkdownPreview />}
    </article>
  );
}

export default function Projects() {
  return (
    <Page
      title="Projects"
      intro="Small command-line utilities, terminal interfaces, and system configurations built for everyday use."
    >
      <div className="mt-7 mb-9 grid gap-4 wide:mt-10 wide:mb-12 wide:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      <ExternalLink className="text-sm" href={github + "?tab=repositories"}>
        View all repositories on GitHub ↗
      </ExternalLink>
    </Page>
  );
}
