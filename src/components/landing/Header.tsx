"use client";

import { useState } from "react";
import type { NavLink } from "./types";

const links: NavLink[] = [
  { href: "#giveaways", label: "Giveaways" },
  { href: "#how", label: "How It Works" },
  { href: "#winners", label: "Winners" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-primary-2 text-white">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-5">
        <div className="font-['Epilogue',sans-serif] text-[18px] font-extrabold tracking-[0.08em] text-accent">
          THE AUS
        </div>

        <nav className="hidden items-center gap-8 text-[13px] font-semibold text-white/90 md:flex">
          {links.map((l, idx) => (
            <a
              key={l.href}
              href={l.href}
              className={[
                "relative pb-1",
                idx === 0 ? "text-white" : "text-white/80 hover:text-white",
              ].join(" ")}
            >
              {l.label}
              {idx === 0 ? (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-accent" />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn-modern grid h-10 w-10 place-items-center rounded-[12px] border border-white/15 bg-white/5 md:hidden"
          >
            <div className="grid gap-1">
              <span
                className={[
                  "block h-[2px] w-[18px] bg-white transition-transform duration-200",
                  open ? "translate-y-[3px] rotate-45" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "block h-[2px] w-[18px] bg-white transition-opacity duration-200",
                  open ? "opacity-0" : "opacity-100",
                ].join(" ")}
              />
              <span
                className={[
                  "block h-[2px] w-[18px] bg-white transition-transform duration-200",
                  open ? "-translate-y-[3px] -rotate-45" : "",
                ].join(" ")}
              />
            </div>
          </button>

          <button
            type="button"
            className="hidden text-[13px] font-semibold text-white/90 hover:text-white md:block"
          >
            Sign In
          </button>
          <button
            type="button"
            className="btn-modern rounded-[12px] bg-accent px-4 py-2 text-[12px] font-extrabold text-[#241a00] md:px-5 md:text-[13px]"
          >
            Enter Now
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-primary-2 md:hidden">
          <div className="mx-auto max-w-[1120px] px-5 py-4">
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[12px] bg-white/5 px-4 py-3 text-[14px] font-semibold text-white/90 hover:bg-white/10 hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                className="rounded-[12px] border border-white/15 bg-transparent px-4 py-3 text-left text-[14px] font-semibold text-white/90"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

