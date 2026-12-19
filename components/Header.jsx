"use client";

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

  return (
    <header className="border-b border-line bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="font-display text-[21px] font-bold text-ink no-underline">
          Tess Core LLC
        </Link>
        <nav className="flex flex-wrap gap-[22px] text-[15px] font-medium">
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
        <Link href="/#contact" className="btn">
          Book a consultation
        </Link>
      </div>
    </header>
  );
}
