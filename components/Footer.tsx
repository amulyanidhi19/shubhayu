"use client";

import { nav, site } from "@/lib/content";
import Monogram from "./ui/Monogram";

export default function Footer() {
  const year = 2026; // build-stamped; avoids hydration drift

  return (
    <footer className="relative border-t border-white/5 bg-ink-800/40">
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-3">
              <Monogram className="h-10 w-10" />
              <span className="font-serif text-lg text-cream">
                {site.name}
                <span className="text-gold">.</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slateish">
              {site.tagline}
            </p>
            <p className="mt-3 text-xs text-slateish/60">{site.location}</p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2.5">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slateish transition-colors hover:text-gold-light"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-slateish transition-colors hover:text-gold-light"
            >
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slateish transition-colors hover:text-gold-light"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-slateish/60 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold/60" />
            {site.brand} — practitioner-led people solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
