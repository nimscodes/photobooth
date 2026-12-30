"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/booking", label: "Book Now" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ businessName }: { businessName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#e7e5f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link href="/" className="flex items-center gap-2" aria-label={businessName}>
            <Image src="/logo-transparent.png" alt={businessName} width={120} height={120} className="h-14 w-14 object-contain" priority />
            <span className="hidden sm:inline text-sm font-bold tracking-tight text-[#222039]">{businessName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              const isBook = link.href === "/booking";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isBook
                      ? "ml-4 px-5 py-2 rounded-full bg-[#7044c5] text-white font-semibold text-sm hover:bg-[#5933a8] transition-colors"
                      : `px-4 py-2 rounded-md text-sm transition-colors ${active ? "text-[#6941b7]" : "text-[#57556d] hover:text-[#222039]"}`
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            className="md:hidden text-[#57556d] hover:text-[#222039] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-[#6941b7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-[#e7e5f0] px-4 pb-4">
          {LINKS.map((link) => {
            const isBook = link.href === "/booking";
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={
                  isBook
                    ? "block mt-3 px-5 py-3 rounded-full bg-[#7044c5] text-white font-semibold text-center text-sm"
                    : `block py-3 text-sm border-b border-[#e7e5f0] ${pathname === link.href ? "text-[#6941b7]" : "text-[#57556d]"}`
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
