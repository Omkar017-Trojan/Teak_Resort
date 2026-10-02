"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "#about", label: "About" },
  { href: "#amenities", label: "Amenities" },
  { href: "#rooms", label: "Rooms" },
  { href: "#gallery", label: "Gallery" },
  { href: "#packages", label: "Packages" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-hairline">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between">
        <a href="#top" className="flex items-center shrink-0" aria-label="Teak Resort — home">
          <Image
            src="/images/Main_Logo.jpg"
            alt="Teak Resort logo — Savele, Karjat"
            width={104}
            height={104}
            priority
            className="w-[52px] h-[52px] object-contain rounded-full"
          />
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-bodytext hover:text-teak-600 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href="tel:+917304207783"
            className="flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-teak-600 transition-colors"
          >
            <svg className="w-4 h-4 text-teak-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.2l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
            </svg>
            073042 07783
          </a>
          <a
            href="https://wa.me/917304207783?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay%20at%20Teak%20Resort."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green !py-2.5 !px-5 text-sm"
          >
            Enquire on WhatsApp
          </a>
        </div>

        <button
          className="lg:hidden w-10 h-10 rounded-xl border border-hairline flex flex-col items-center justify-center gap-[5px]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-[2px] bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block w-5 h-[2px] bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-[2px] bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-hairline bg-white px-4 py-4 space-y-1 animate-fade-up">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-[15px] font-medium text-ink hover:bg-teak-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+917304207783"
            className="block px-3 py-2.5 rounded-lg text-[15px] font-medium text-ink hover:bg-teak-50"
          >
            Call: 073042 07783
          </a>
          <a
            href="https://wa.me/917304207783?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay%20at%20Teak%20Resort."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green w-full mt-2"
          >
            Enquire on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}