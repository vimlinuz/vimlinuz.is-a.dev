import ExternalLink from "./ExternalLink";
import Image from "next/image";
import { github, ring } from "../links";

const link =
  "relative rounded-2xl whitespace-nowrap px-1 max-[360px]:px-0.5 py-1 text-[clamp(0.75rem,3.55vw,0.875rem)]/[1.6] ring:py-[0.15rem] font-medium text-slate-300 transition duration-300 ring:px-[0.6rem] ring:text-[0.85rem] hover:bg-lavender/10 hover:text-ink motion-safe:hover:-translate-y-px before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:w-full before:opacity-0 before:bg-linear-to-r before:from-transparent before:via-lavender/20 before:to-transparent motion-safe:before:transition-[left,opacity] before:duration-400 before:ease-[ease] ring:[&:is(:hover,:focus-visible)]:before:left-full ring:[&:is(:hover,:focus-visible)]:before:opacity-100 hover:text-shadow-[0_0_8px_#bb86fc4d]";
export default function NixWebring() {
  return (
    <nav
      aria-label="Nix Webring"
      className="mt-2 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] w-[calc(100%+1rem)] max-w-[454px] items-center overflow-hidden rounded-[25px] border border-white/10 bg-black/30 px-1 py-0.5 shadow-[0_4px_16px_#0005] backdrop-blur-[10px] ring:mt-4 ring:gap-3 ring:px-6 ring:py-[0.35rem]"
    >
      <div className="flex justify-evenly">
        <ExternalLink className={link} href={ring + "/prev/vimlinuz"}>
          ◖&nbsp;prev
        </ExternalLink>
        <ExternalLink className={link} href={ring}>
          Nix Webring
        </ExternalLink>
      </div>
      <a
        className="p-1 ring:mx-[0.3rem] ring:p-0"
        href={github + "/nixos"}
        target="_blank"
        rel="noopener noreferrer"
        title="My NixOS config"
      >
        <Image
          className="size-6 motion-safe:animate-nix motion-safe:hover:animate-nix-spin hover:filter-[drop-shadow(0_0_20px_#bb86fc)_drop-shadow(0_0_30px_#4ecdc4cc)]"
          src="/nix.svg"
          alt="My NixOS configuration"
          width={24}
          height={24}
        />
      </a>
      <div className="flex justify-evenly">
        <ExternalLink className={link} href={ring + "/rand"}>
          Random
        </ExternalLink>
        <ExternalLink className={link} href={ring + "/next/vimlinuz"}>
          next&nbsp;◗
        </ExternalLink>
      </div>
    </nav>
  );
}
