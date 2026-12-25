"use client";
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
      <div className="wrap bar">
        <Link
          className="brand gradient"
          href="/"
          onClick={() => setOpen(false)}
        >
          vimlinuz
        </Link>
        <button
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
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {["Home", "About", "Projects"].map((label) => {
            const href = label === "Home" ? "/" : "/" + label.toLowerCase();
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          <a href={contributions} onClick={() => setOpen(false)}>
            Open Source ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
