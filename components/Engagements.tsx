"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { engagements } from "@/lib/content";
import { Icon, type IconKey } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Engagements() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.index ?? 0
            );
            setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="practice"
      className="relative scroll-mt-24 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Six areas of engagement"
          title="An integrated framework across the full people agenda."
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-slateish sm:text-base">
            One practitioner-led partner spanning organization design, rewards,
            analytics, culture and leadership — each area is a complete practice
            in its own right, and stronger when they work together.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
          {/* Sticky rail (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 space-y-1">
              {engagements.map((e, i) => (
                <button
                  key={e.id}
                  onClick={() =>
                    refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })
                  }
                  className={`group flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-400 ${
                    active === i
                      ? "border-gold/40 bg-gold/[0.07]"
                      : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`font-serif text-sm tabular-nums transition-colors ${
                      active === i ? "text-gold" : "text-slateish/50"
                    }`}
                  >
                    {e.number}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-400 ${
                      active === i
                        ? "border-gold/40 bg-gold/10 text-gold-light"
                        : "border-white/10 text-slateish group-hover:text-cream"
                    }`}
                  >
                    <Icon name={e.icon as IconKey} className="h-5 w-5" />
                  </span>
                  <span
                    className={`text-sm leading-snug transition-colors ${
                      active === i ? "text-cream" : "text-slateish group-hover:text-cream"
                    }`}
                  >
                    {e.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Detail panels */}
          <div className="space-y-8 lg:space-y-16">
            {engagements.map((e, i) => (
              <div
                key={e.id}
                data-index={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={e.id}
                className="scroll-mt-28"
              >
                <EngagementDetail e={e} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EngagementDetail({
  e,
  index,
}: {
  e: (typeof engagements)[number];
  index: number;
}) {
  const isProgram = e.clients.length === 1 && e.clients[0].length > 60;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="card-surface relative overflow-hidden rounded-3xl p-7 sm:p-9"
    >
      {/* Big ghost number */}
      <span className="pointer-events-none absolute -right-2 -top-8 font-serif text-[8rem] font-medium leading-none text-white/[0.03] sm:text-[10rem]">
        {e.number}
      </span>

      <div className="relative">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold-light">
            <Icon name={e.icon as IconKey} className="h-7 w-7" />
          </span>
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              {e.number}
            </span>
            <h3 className="font-serif text-2xl font-medium leading-tight text-cream sm:text-[1.7rem]">
              {e.title}
            </h3>
          </div>
        </div>

        <p className="mt-6 border-l-2 border-gold/40 pl-4 text-[14.5px] leading-relaxed text-slateish sm:text-[15px]">
          {e.problem}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/70">
              Potential engagements
            </h4>
            <ul className="space-y-2.5">
              {e.engagements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slateish">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/5 bg-ink/40 p-5">
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {isProgram ? "How it's delivered" : "Who it's for"}
            </h4>
            {isProgram ? (
              <p className="text-sm leading-relaxed text-slateish">{e.clients[0]}</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {e.clients.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-slateish"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
