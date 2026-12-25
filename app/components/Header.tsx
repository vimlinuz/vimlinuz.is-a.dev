"use client";
import ExternalLink from "./ExternalLink";
import { Wordmark } from "./Wordmark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { contributions } from "../links";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="relative z-10 border-b border-line"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mx-auto flex max-w-[840px] items-center justify-between px-5 py-4 wide:px-6 wide:py-5">
        <Link className="text-[28px]/8" href="/" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <button
          className="grid size-10 cursor-pointer place-items-center border border-white/13 bg-panel text-ink hover:border-lavender hover:text-lavender wide:hidden"
          ref={toggle}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              d={open ? "M3 3L17 17M3 17L17 3" : "M2 5H18M2 10H18M2 15H18"}
            />
          </svg>
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          data-open={open}
          className="absolute inset-x-0 top-full hidden flex-col border-y border-line bg-[#14142a] px-5 py-3 text-sm/[1.6] font-medium shadow-xl data-[open=true]:flex wide:static wide:flex wide:flex-row wide:items-center wide:gap-7 wide:border-0 wide:bg-transparent wide:p-0 wide:shadow-none [&_a]:py-3 wide:[&_a]:py-0"
        >
          {["Home", "About", "Projects", "Uses"].map((label) => {
            const href = label === "Home" ? "/" : "/" + label.toLowerCase();
            return (
              <Link
                key={href}
                className="aria-[current=page]:text-lavender aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                href={href}
                onClick={() => setOpen(false)}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          <ExternalLink href={contributions} onClick={() => setOpen(false)}>
            Open Source ↗
          </ExternalLink>
        </nav>
      </div>
    </header>
  );
}
