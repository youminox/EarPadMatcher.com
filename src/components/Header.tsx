"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_NAME } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090a0f]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-sky-400 text-[#090a0f] shadow-lg shadow-violet-500/25">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path d="M4 13a8 8 0 0 1 16 0" strokeLinecap="round" />
              <rect x="3" y="13" width="4" height="7" rx="2" />
              <rect x="17" y="13" width="4" height="7" rx="2" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-white">
              {SITE_NAME}
              <span className="text-violet-400">.com</span>
            </span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Acoustic Fit Lab
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex">
          <Link href="/#matcher" className="transition hover:text-white">
            Pad Matcher
          </Link>
          <Link href="/category/sony-ear-pads-parts" className="transition hover:text-white">
            Sony
          </Link>
          <Link href="/category/bose-ear-pads-parts" className="transition hover:text-white">
            Bose
          </Link>
          <Link href="/category/apple-beats-cushions" className="transition hover:text-white">
            Apple &amp; Beats
          </Link>
          <Link href="/category/gaming-headset-pads" className="transition hover:text-white">
            Gaming
          </Link>
          <Link href="/category/sennheiser-audiophile-pads" className="transition hover:text-white">
            Audiophile
          </Link>
          <Link href="/guides" className="transition hover:text-white">
            All Guides
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat("Which replacement ear pads fit my headphones?")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/15 px-3.5 py-1.5 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/25 hover:text-white cursor-pointer"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Ask Fit AI
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0d1018] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link
              href="/#matcher"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-violet-500/15 px-3 py-2 font-semibold text-violet-200"
            >
              Interactive Matcher
            </Link>
            <Link
              href="/guides"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-white/5 px-3 py-2 text-slate-200"
            >
              All Published Guides
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-white/5 px-3 py-2 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
