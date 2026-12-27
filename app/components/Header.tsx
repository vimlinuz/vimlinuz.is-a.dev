"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LuHouse,
  LuUser,
  LuFolderOpen,
  LuTerminal,
  LuChevronRight,
} from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import { contributions } from "../links";
import ExternalLink from "./ExternalLink";

const pages = [
  { href: "/", label: "Home", icon: LuHouse },
  { href: "/about", label: "About", icon: LuUser },
  { href: "/projects", label: "Projects", icon: LuFolderOpen },
  { href: "/uses", label: "Uses", icon: LuTerminal },
];

const item =
  "group relative h-11 shrink-0 lg:w-full items-center rounded-full px-3 text-slate-300 hover:bg-white/10 hover:text-ink aria-[current=page]:bg-[#c9beff] aria-[current=page]:text-[#1b0062]";

function Label({
  children,
  contributionsLink = false,
}: {
  children: string;
  contributionsLink?: boolean;
}) {
  return (
    <>
      <span className="max-w-0 overflow-hidden whitespace-nowrap motion-safe:transition-all motion-safe:duration-[220ms] lg:group-data-[expanded=true]/dock:ml-2 lg:group-data-[expanded=true]/dock:max-w-64">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={
          (contributionsLink
            ? "right-0 lg:right-auto"
            : "max-lg:left-1/2 max-lg:-translate-x-1/2 lg:group-data-[expanded=true]/dock:hidden") +
          " pointer-events-none absolute max-lg:bottom-full max-lg:mb-3 lg:left-full lg:ml-3 whitespace-nowrap rounded-lg border border-white/15 bg-panel px-2.5 py-1 text-xs text-ink opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        }
      >
        {children}
      </span>
    </>
  );
}

export default function Header() {
  const path = usePathname();
  const [expanded, setExpanded] = useState(false);

  return (
    <nav
      aria-label="Main"
      data-expanded={expanded}
      onKeyDown={(event) => {
        if (event.key === "Escape") setExpanded(false);
      }}
      className="group/dock fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-3xl border border-white/15 bg-[#14142b]/75 p-1.5 text-sm font-medium shadow-2xl backdrop-blur-xl lg:bottom-auto lg:left-7 lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 lg:flex-col lg:items-stretch lg:max-h-[95dvh] lg:[@media(max-height:340px)]:overflow-y-auto"
    >
      {pages.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
          className={item + " flex"}
        >
          <Icon size={20} className="shrink-0" aria-hidden="true" />
          <Label>{label}</Label>
        </Link>
      ))}
      <span className="mx-1 h-6 w-px bg-white/15 lg:my-1 lg:h-px lg:w-auto lg:shrink-0" />
      <ExternalLink
        href={contributions}
        aria-label="My open-source contributions on GitHub"
        className={item + " flex"}
      >
        <FaGithub size={20} className="shrink-0" aria-hidden="true" />
        <Label contributionsLink>My open-source contributions</Label>
      </ExternalLink>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className={item + " cursor-pointer hidden lg:flex"}
      >
        <LuChevronRight
          size={20}
          aria-hidden="true"
          className="shrink-0 motion-safe:transition-transform group-aria-expanded:rotate-180"
        />
        <Label>{expanded ? "Collapse" : "Expand"}</Label>
      </button>
    </nav>
  );
}
