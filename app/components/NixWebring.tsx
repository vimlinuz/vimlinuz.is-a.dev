import Image from "next/image";
import { github, ring } from "../links";

const link =
  "relative overflow-hidden rounded-2xl px-[0.35rem] py-[0.15rem] text-xs/[1.6] font-medium text-slate-300 transition duration-300 ring:px-[0.6rem] ring:text-[0.85rem] hover:bg-lavender/10 hover:text-ink motion-safe:hover:-translate-y-px before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-lavender/20 before:to-transparent motion-safe:before:transition-transform before:duration-400 hover:before:translate-x-full";
export default function NixWebring() {
  return (
    <nav
      aria-label="Nix Webring"
      className="mt-2 flex flex-wrap items-center justify-center gap-[0.3rem] rounded-[25px] border border-white/10 bg-black/30 px-2 py-1 shadow-[0_4px_16px_#0005] backdrop-blur-[10px] ring:mt-4 ring:gap-5 ring:px-6 ring:py-[0.35rem]"
    >
      <a className={link} href={ring + "/prev/vimlinuz"}>
        ◖&nbsp;prev
      </a>
      <a className={link} href={ring}>
        Nix Webring
      </a>
      <a
        className="mx-[0.2rem] ring:mx-[0.3rem] motion-safe:animate-nix motion-safe:hover:animate-nix-spin hover:drop-shadow-[0_0_20px_#bb86fc]"
        href={github + "/nixos"}
        target="_blank"
        rel="noopener noreferrer"
        title="My NixOS config"
      >
        <Image
          className="size-5 ring:size-6"
          src="/nix.svg"
          alt="My NixOS configuration"
          width={24}
          height={24}
        />
      </a>
      <a className={link} href={ring + "/rand"}>
        Random
      </a>
      <a className={link} href={ring + "/next/vimlinuz"}>
        next&nbsp;◗
      </a>
    </nav>
  );
}
