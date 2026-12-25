"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contributions } from "../links";
import ExternalLink from "./ExternalLink";

const pages = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/about",
    label: "About",
  },
  {
    href: "/projects",
    label: "Projects",
  },
  {
    href: "/uses",
    label: "Uses",
  },
];

export default function Header() {
  const path = usePathname();

  return (
    <header className="border-b border-line">
      <nav
        aria-label="Main"
        className="mx-auto flex items-center justify-center gap-2 px-2 py-2 text-[13px] font-medium sm:gap-2.5 sm:py-3"
      >
        <div className="flex items-center rounded-full border border-white/10 bg-black/15 p-1 shadow-sm">
          {pages.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="grid min-h-11 min-w-11 place-items-center rounded-full px-1.5 text-slate-300 hover:bg-white/6 hover:text-ink focus-visible:bg-white/6 focus-visible:outline-offset-0 active:bg-white/10 aria-[current=page]:bg-lavender/15 aria-[current=page]:text-[#dbc0ff] aria-[current=page]:inset-ring aria-[current=page]:inset-ring-lavender/25 motion-reduce:transition-none min-[370px]:px-2.5 min-[440px]:px-4 sm:min-h-9 sm:px-4"
            >
              {label}
            </Link>
          ))}
        </div>
        <ExternalLink
          href={contributions}
          aria-label="Open source contributions on GitHub"
          title="Open source contributions on GitHub"
          className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/4 text-ink hover:border-aqua/40 hover:bg-aqua/8 hover:text-aqua focus-visible:border-aqua active:bg-aqua/15 motion-reduce:transition-none min-[560px]:px-3 sm:min-h-9"
        >
          <Image src="/github.svg" alt="" width={16} height={16} />
          <span className="hidden min-[560px]:inline">Open Source</span>
          <svg
            className="hidden size-4 min-[560px]:block"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 15 15 5M6 5h9v9" />
          </svg>
        </ExternalLink>
      </nav>
    </header>
  );
}
