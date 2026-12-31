export const github = "https://github.com/vimlinuz";
export const contributions =
  "https://github.com/search?type=pullrequests&q=is%3Apr+author%3Avimlinuz+is%3Amerged+-user%3Avimlinuz";
export const email = ["vimlinuz", "gmail.com"] as const;
export const discord = "https://discord.com/users/1264839409937678442";
export const matrix = "https://matrix.to/#/@vimlinuz:matrix.org";
export const ring = "https://nixwebr.ing";

export const profile = {
  name: "Santosh Shrestha",
  handle: "vimlinuz",
  avatar: "/vimlinuz.png",
  site: "https://vimlinuz.is-a.dev",
  summary:
    "I build command-line tools in Rust and maintain packages in Nixpkgs.",
  intro:
    "I spend most of my time in a Linux terminal and have a habit of turning minor inconveniences into weekend projects.",
  source: github + "/vimlinuz.is-a.dev",
  repositories: github + "?tab=repositories",
  matrixHandle: "@vimlinuz:matrix.org",
};
export const navigation = [
  ["Projects", "/projects"],
  ["Setup", "/uses"],
  ["About", "/about"],
  ["Contact", "/about#contact"],
] as const;
export const webring = [
  ["Previous", ring + "/prev/vimlinuz"],
  ["Nix Webring", ring],
  ["Random", ring + "/rand"],
  ["Next", ring + "/next/vimlinuz"],
];
export const about = {
  study:
    "I’m currently a BSc CSIT student working toward becoming a systems programmer. My favorite way to learn is to pick something I do every day on Linux and see if I can build a tool for it.",
  tools:
    "I like staying in my editor when I write. So I built mdwatch, a Rust tool that refreshes a Markdown preview in my browser every time I save. For switching projects, I wrote tmux-sm. I can type part of a directory name and jump straight into a tmux session there.",
  keyboard:
    "I have a soft spot for low-level software and anything that keeps my hands on the keyboard. I’d like to say it’s for efficiency, but honestly, I’m just terrible with a mouse.",
  learning:
    "I’m learning how language models work, from attention in Transformers to fine-tuning pretrained models with PyTorch. One of my experiments is wordpilot, an autocomplete tool trained on the complete works of Shakespeare.",
  open: "My open-source contributions mostly revolve around the Linux ecosystem, developer tooling, and NixOS. It usually starts with something bothering me enough to look at the source code. Sometimes I find a workaround, sometimes I learn something new, and occasionally I end up opening a pull request.",
  contact:
    "Want to talk about Linux, Rust, or something you’re building? I prefer Discord.",
};
export const interests = [
  "Systems programming",
  "Operating systems",
  "Rust",
  "Linux and NixOS",
  "Developer tooling",
  "Open-source software",
];
export const projects = [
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

export const config = github + "/nixos";
export const setup: Record<string, [string, string, string, string?][]> = {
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
      "My collection of desktop wallpapers.",
      github + "/wall-archive",
    ],
    [
      "cursor",
      "Cursor theme",
      "Night Diamond, a cursor theme I packaged for NixOS.",
      "https://github.com/NixOS/nixpkgs/pull/445728",
    ],
  ],
};

export const setupIntro =
  "The operating system, editor, hardware, and small aesthetic details I rely on every day.";
export const video = {
  src: "/nixos/walkthrough.webm",
  title: "NixOS desktop walkthrough",
  duration: "1:03",
  original: config + "/blob/main/docs/assets/desktop-walkthrough.mp4",
};
export const captures = [
  ["desktop-wallpaper", "Niri desktop and panel"],
  ["neovim-alpha-dashboard", "Neovim dashboard"],
  ["neovim-alpha-with-zathura-pdf", "Neovim beside a PDF in Zathura"],
  ["obsidian-graph-view-and-note", "Obsidian graph and notes"],
  ["vesktop-and-btop", "Vesktop and the btop system monitor"],
  ["zed-helm-project", "Editing helm in Zed"],
  ["zed-rust-split-view", "Rust in Zed’s split view"],
] as const;

export const quotes = [
  {
    author: "Sparsha",
    quote: "She is AI",
  },
  {
    author: "Ecstasy",
    quote: "If I change that's when I will actually grow",
  },
  {
    author: "Nguyễn Văn Thắng - 01:02",
    quote: "ok bye Pheri bhetaula! Is that your language?",
  },
  {
    author: "Wroclaw - [NIX] - 01:29",
    quote:
      "Time is constant, for you, the viewer, 1 second per second, but you see others experiencing time at a different pace, and others see you experiencing time at a different pace",
  },
  {
    author: "juli0n_ - [NIX] - 01:28",
    quote:
      "Did you people know that time is not a constant, but based on the viewer",
  },
  {
    author: "cybardev - [NIX] - 22:38",
    quote:
      "A jack of all trades and master of none, is often better than a master of one.",
  },
];
export const markdownExample = { title: "Notes", tasks: ["Build", "Publish"] };
