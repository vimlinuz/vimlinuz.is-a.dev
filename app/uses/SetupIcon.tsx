import Image from "next/image";

// Niri's resources/niri.svg, Devicon's Neovim mark, and Simple Icons.
const icons = {
  github: "/github.svg",
  nix: "/nix.svg",
  niri: "/icons/niri.svg",
  neovim: "/icons/neovim.svg",
  tmux: "/icons/tmux.svg",
  nushell: "/icons/nushell.svg",
  git: "/icons/git.svg",
  rust: "/icons/rust.svg",

  home: <path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9" />,
  laptop: <path d="M4 16V5h16v11M4 16h16l2 3H2z" />,
  cpu: (
    <path d="M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3" />
  ),
  memory: (
    <path d="M2 6h20v11H2zM6 10v3m4-3v3m4-3v3m4-3v3M5 17v2m4-2v2m6-2v2m4-2v2" />
  ),
  storage: <path d="M2 13l4-8h12l4 8v6H2zM2 13h20M6 16h1m3 0h1" />,
  fonts: <path d="M3 7V4h12v3M9 4v16m-4 0h8m0-8v-2h9v2m-4.5-2v10m-2.5 0h5" />,
  palette: (
    <path d="M12 2a10 10 0 1 0 0 20c3 0 3-2 2-4s0-4 3-4h2c5 0 4-12-7-12ZM7 10h.5M11 6.5h.5M16 8h.5M7 15h.5" />
  ),
  wallpaper: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <circle cx="8" cy="9" r="1.5" />
      <path d="m3 18 5-5 3 3 6-7 5 6" />
    </>
  ),
  cursor: <path d="m4 3 16 10-7 1-4 7z" />,
};

export type SetupIconName = keyof typeof icons;

export default function SetupIcon({ name }: { name: SetupIconName }) {
  const size = "mt-0.5 size-5 shrink-0";
  const icon = icons[name];
  if (typeof icon === "string") {
    return <Image className={size} src={icon} width={20} height={20} alt="" />;
  }
  return (
    <svg
      className={size + " text-aqua group-even:text-lavender"}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}
