"use client";

import ExternalLink from "../components/ExternalLink";
import Image from "next/image";
import { useState } from "react";
import { github } from "../links";

const captures = [
  ["desktop-wallpaper", "Niri desktop and panel"],
  ["neovim-alpha-dashboard", "Neovim dashboard"],
  ["neovim-alpha-with-zathura-pdf", "Neovim beside a PDF in Zathura"],
  ["obsidian-graph-view-and-note", "Obsidian graph and notes"],
  ["vesktop-and-btop", "Vesktop and the btop system monitor"],
  ["zed-helm-project", "Editing helm in Zed"],
  ["zed-rust-split-view", "Rust in Zed’s split view"],
] as const;

export default function DesktopGallery() {
  const [selected, setSelected] = useState<number | null>(0);
  const capture = selected === null ? null : captures[selected];

  return (
    <figure className="rounded-[14px] border border-white/10 bg-panel p-2.5">
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 -z-10 rounded-xl bg-linear-to-br from-aqua via-cyan-500 to-lavender opacity-45 blur-lg wide:blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 -z-10 rounded-xl bg-linear-to-br from-lavender via-indigo-500 to-aqua opacity-50 blur-md motion-safe:animate-gallery-glow wide:blur-xl"
        />
        <div className="aspect-video overflow-hidden rounded-lg bg-black ring-1 ring-white/20">
          {capture ? (
            <a
              href={"/nixos/" + capture[0] + ".webp"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open full size: " + capture[1]}
            >
              <Image
                src={"/nixos/" + capture[0] + ".webp"}
                alt={capture[1]}
                width={1920}
                height={1080}
                sizes="(max-width: 840px) 94vw, 770px"
                loading="eager"
              />
            </a>
          ) : (
            <video
              className="size-full"
              controls
              playsInline
              autoPlay
              muted
              aria-label="NixOS desktop walkthrough"
              src="/nixos/walkthrough.webm"
            />
          )}
        </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 py-3 text-sm">
        <span aria-live="polite">
          {capture ? capture[1] : "NixOS desktop walkthrough"}
        </span>
        {capture ? (
          <button
            type="button"
            className="cursor-pointer text-aqua hover:text-lavender"
            onClick={() => setSelected(null)}
          >
            ▷ Watch demo · 1:03
          </button>
        ) : (
          <ExternalLink
            className="text-aqua hover:text-lavender"
            href={
              github + "/nixos/blob/main/docs/assets/desktop-walkthrough.mp4"
            }
          >
            Original video ↗
          </ExternalLink>
        )}
      </figcaption>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {captures.map(([file, label], index) => (
          <button
            key={file}
            type="button"
            aria-label={label}
            aria-pressed={selected === index}
            title={label}
            onClick={() => setSelected(index)}
            className="cursor-pointer overflow-hidden rounded-md border border-white/10 opacity-70 transition-[opacity,border-color,box-shadow] duration-300 hover:opacity-100 aria-pressed:border-aqua aria-pressed:opacity-100 aria-pressed:shadow-[0_0_12px_#4ecdc467] motion-reduce:transition-none"
          >
            <Image
              src={"/nixos/" + file + ".webp"}
              width={1920}
              height={1080}
              sizes="(max-width: 640px) 22vw, 105px"
              alt=""
            />
          </button>
        ))}
      </div>
    </figure>
  );
}
