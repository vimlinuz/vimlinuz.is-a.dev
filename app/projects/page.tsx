import Image from "next/image";
import ExternalLink from "../components/ExternalLink";
import Page from "../components/Page";
import { github } from "../links";

export const metadata = { title: "Projects" };

const projects = [
  {
    name: "mdwatch",
    description:
      "Write Markdown in your editor. Every time you save, mdwatch refreshes the preview in your browser.",
    language: "Rust",
    link: { label: "Install", anchor: "#installation" },
  },
  {
    name: "tmux-sm",
    description:
      "Type part of a directory name to jump into a tmux session there.",
    language: "Shell",
  },
  {
    name: "rmxt",
    description: "Trash and restore files from the command line.",
    language: "Rust",
    link: { label: "Docs", anchor: "#readme" },
  },
  {
    name: "crane-rs",
    description:
      "Share files over your local network through a self-hosted web interface.",
    language: "Rust",
  },
  {
    name: "rustylens",
    description:
      "Convert images directly in your browser with Rust and WebAssembly.",
    language: "Rust",
  },
  {
    name: "nmtui",
    description:
      "A terminal interface for managing connections with NetworkManager.",
    language: "Rust",
  },
  {
    name: "nixos",
    description: "My NixOS configuration and Home Manager dotfiles.",
    language: "Nix",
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

function ProjectIcon({ name }: Pick<Project, "name">) {
  return (
    <span
      className="grid size-6 shrink-0 place-items-center text-muted"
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
      className="grid grid-cols-2 divide-x divide-line rounded-lg border border-line bg-black/15 text-sm leading-6"
    >
      <div className="p-3 font-mono text-xs/6 wide:p-4">
        <div className="text-lavender"># Notes</div>
        <div>- [x] Build</div>
        <div>- [ ] Publish</div>
      </div>
      <div className="p-3 text-ink wide:p-4">
        <div className="font-semibold">Notes</div>
        {["Build", "Publish"].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <span className="grid size-3 place-items-center rounded-[3px] border border-muted text-[10px]/3 not-empty:border-aqua not-empty:bg-aqua not-empty:text-black">
              {item === "Build" && "✓"}
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

const languageColor = {
  Rust: "bg-coral",
  Nix: "bg-lavender",
  Shell: "bg-aqua",
};

function ProjectEntry({ project }: { project: Project }) {
  const url = github + "/" + project.name;
  const featured = project.name === "mdwatch";

  return (
    <article
      className={
        featured
          ? "relative mb-3 grid items-center gap-5 rounded-2xl border border-aqua/20 bg-aqua/5 p-4 wide:grid-cols-[1fr_46%] wide:gap-8 wide:p-6"
          : "relative border-b border-line py-5"
      }
    >
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1.5">
        <ProjectIcon name={project.name} />
        <h2 className="mb-0 font-mono text-lg/7 font-medium">
          <ExternalLink
            href={url}
            aria-label={project.name + " on GitHub"}
            className="group inline-flex items-center gap-2 after:absolute after:inset-0 focus-visible:text-aqua"
          >
            {project.name}
            <span
              aria-hidden="true"
              className="text-base text-muted group-hover:text-aqua"
            >
              ↗
            </span>
          </ExternalLink>
        </h2>
        <span className="flex items-center gap-2 font-mono text-xs">
          <span
            className={`size-2 rounded-full ${languageColor[project.language]}`}
          />
          {project.language}
        </span>
        <p className="col-span-full text-sm/[22px] text-pretty wide:col-start-2">
          {project.description}{" "}
          {"link" in project && (
            <ExternalLink
              className="relative inline-block min-h-6 text-aqua underline-offset-4 hover:underline"
              href={url + project.link.anchor}
            >
              {project.link.label}
            </ExternalLink>
          )}
        </p>
      </div>
      {featured && <MarkdownPreview />}
    </article>
  );
}

export default function Projects() {
  return (
    <Page>
      <header className="mb-6 flex items-center justify-between gap-3 wide:mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Projects
        </h1>
        <ExternalLink
          className="flex items-center gap-2 text-sm"
          href={github + "?tab=repositories"}
        >
          <Image src="/github.svg" alt="" width={16} height={16} />
          All repositories ↗
        </ExternalLink>
      </header>
      {projects.map((project) => (
        <ProjectEntry key={project.name} project={project} />
      ))}
    </Page>
  );
}
