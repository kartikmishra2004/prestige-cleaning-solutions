"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        d="M14 5l7 7m0 0l-7 7m7-7H3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${
          isOpen ? "translate-y-[7px] rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition ${
          isOpen ? "opacity-0" : ""
        }`}
      />
      <span
        className={`absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current transition ${
          isOpen ? "-translate-y-[7px] -rotate-45" : ""
        }`}
      />
    </span>
  );
}

export default function SiteNavbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 py-3 sm:px-4 sm:py-4">
      <div className="relative mx-auto max-w-[1140px] rounded-full border border-black/10 bg-white/85 px-3 py-2 shadow-[0_14px_40px_-28px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <Link
            className="rounded-full px-2 text-base font-black uppercase tracking-normal sm:text-xl"
            href="/"
            onClick={() => setIsOpen(false)}
          >
            {"<PC/>"}
          </Link>

          <nav className="hidden items-center gap-2 rounded-full bg-gray-50 p-1 text-[11px] font-bold uppercase text-gray-400 md:flex">
            {navItems.map((item) => (
              <Link
                className={`rounded-full px-5 py-2.5 transition ${
                  pathname === item.href
                    ? "bg-white text-[#111111] shadow-sm"
                    : "hover:text-[#111111]"
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              aria-label="Open contact"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition hover:bg-gray-50"
              href="/contact"
            >
              <ArrowIcon className="h-4 w-4 -rotate-45" />
            </Link>
            <Link
              className="rounded-full bg-[#d1e231] px-7 py-2.5 text-[11px] font-extrabold uppercase transition hover:brightness-105"
              href="/contact"
            >
              Contact Us
            </Link>
          </div>

          <button
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white md:hidden"
            onClick={() => setIsOpen((value) => !value)}
            type="button"
          >
            <MenuIcon isOpen={isOpen} />
          </button>
        </div>

        {isOpen ? (
          <div className="absolute left-0 mt-2 w-full overflow-hidden rounded-[28px] border border-black/5 bg-[#f6f6f6] p-2 md:hidden">
            <nav className="grid gap-2">
              {navItems.map((item) => (
                <Link
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[11px] font-black uppercase transition ${
                    pathname === item.href
                      ? "bg-white text-[#111111] shadow-sm"
                      : "text-gray-500 hover:bg-white hover:text-[#111111]"
                  }`}
                  href={item.href}
                  key={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                  <ArrowIcon className="h-4 w-4 -rotate-45" />
                </Link>
              ))}
            </nav>
            <Link
              className="mt-2 flex items-center justify-center rounded-2xl bg-[#d1e231] px-5 py-4 text-[11px] font-black uppercase text-black"
              href="/contact"
              onClick={() => setIsOpen(false)}
            >
              Book a cleaning
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
