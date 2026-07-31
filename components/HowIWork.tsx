"use client";

import { models } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";

export default function HowIWork() {
  return (
    <section
      id="how-i-work"
      className="relative scroll-mt-24 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="How I work"
          title="Three ways to bring me in."
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-slateish sm:text-base">
            Every engagement is scoped to your stage and ambition — whether you
            need a thinking partner, a defined outcome, or hands-on leadership to
            stand the function up.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1}>
              <TiltCard className="h-full [transform-style:preserve-3d]">
                <div className="card-surface flex h-full flex-col rounded-3xl p-7 sm:p-8">
                  <span className="font-serif text-sm text-gold">
                    0{i + 1}
                  </span>
                  <div className="mt-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-slateish/70">
                      {m.kicker}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-cream">
                      {m.title}
                    </h3>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slateish">
                    {m.body}
                  </p>
                  <div className="mt-6 h-px w-full bg-gradient-to-r from-gold/40 to-transparent" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
