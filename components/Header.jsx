"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/services", label: "Services and pricing" },
  { href: "/client-stories", label: "Client stories" },
  { href: "/security", label: "Data security" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line bg-white">
      <div className="wrap px-5 sm:px-8">
        <div className="flex flex-nowrap items-center justify-between gap-1.5 py-4 sm:gap-4">
          <Link
            href="/"
            className="min-w-0 truncate font-display text-[18px] font-bold text-ink no-underline sm:text-[21px]"
          >
            Tess Core LLC
          </Link>

          <nav className="hidden gap-[22px] text-[15px] font-medium md:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={active ? "text-ink underline" : "text-brand hover:text-brand-dark"}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="btn whitespace-nowrap px-2.5 py-2 text-[13px] sm:px-[22px] sm:py-[13px] sm:text-[15px]"
            >
              Book a consultation
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex cursor-pointer flex-col items-center justify-center gap-[5px] border-0 bg-transparent p-1 sm:p-2 md:hidden"
            >
              <span
                className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span className={`block h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span
                className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        {open && (
          <nav className="flex flex-col gap-4 border-t border-line py-4 text-[15px] font-medium md:hidden">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={active ? "text-ink underline" : "text-brand hover:text-brand-dark"}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
