"use client";

import Link from "next/link";
import { useState } from "react";
import { FileDown, Menu, Search, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface NavbarProps {
  onOpenPalette?: () => void;
}

const NAV_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "Benchmarks", href: "/#benchmarks" },
  { label: "Recognition", href: "/#recognition" },
  { label: "Stack", href: "/#skills" },
  { label: "Resumes", href: "/resume" },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090b10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="focus-ring flex items-center gap-2.5 rounded-md px-1 py-1 font-mono text-sm font-medium tracking-tight text-zinc-100 hover:text-white"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
          <span>anmol.cv</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded px-1 py-1 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="focus-ring flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-200"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">
                ⌘K
              </kbd>
            </button>
          )}
          <a
            href={PROFILE.resumes[0].href}
            download
            className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
          >
            <FileDown className="h-3.5 w-3.5" />
            CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="focus-ring rounded-lg border border-white/10 p-2 text-zinc-300 md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/[0.07] bg-[#0b0e15] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-white/[0.07] pt-3">
              <a
                href={PROFILE.resumes[0].href}
                download
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-400 px-3 py-2 text-xs font-semibold text-zinc-950"
              >
                <FileDown className="h-3.5 w-3.5" />
                Applied AI CV
              </a>
              <a
                href={PROFILE.resumes[1].href}
                download
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-zinc-200"
              >
                <FileDown className="h-3.5 w-3.5" />
                Research CV
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
