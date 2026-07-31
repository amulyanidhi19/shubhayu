"use client";

import { stats, pedigree } from "@/lib/content";
import Counter from "./ui/Counter";
import Reveal from "./ui/Reveal";

export default function Stats() {
  return (
    <section className="relative border-y border-white/5 bg-ink-800/40">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-center md:text-left">
                <div className="font-serif text-4xl font-medium text-gradient-gold sm:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-xs leading-snug text-slateish sm:text-sm">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Credibility marquee */}
        <div className="mt-14">
          <Reveal>
            <p className="mb-5 text-center text-[11px] uppercase tracking-[0.28em] text-slateish/70">
              A career built inside category-defining organizations
            </p>
          </Reveal>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-12 py-2">
              {[...pedigree, ...pedigree].map((p, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap font-serif text-lg text-slateish/70 transition-colors hover:text-cream"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
