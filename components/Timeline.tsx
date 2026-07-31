"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline, education } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 55%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="track-record"
      className="relative scroll-mt-24 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Track record"
          title="Nearly three decades of building people functions at scale."
        />

        <div ref={containerRef} className="relative mt-16 pl-8 sm:pl-0">
          {/* Center/left rail */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-gold-light via-gold to-gold/0 sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-16">
            {timeline.map((role, i) => (
              <TimelineItem key={role.company + i} role={role} index={i} />
            ))}
          </div>
        </div>

        {/* Education */}
        <Reveal>
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {education.map((ed) => (
              <div
                key={ed.school}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-ink-800/40 px-6 py-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 text-gold-light">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M12 4L2 9l10 5 8-4v6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6 11.5V16c0 1.1 2.7 2 6 2s6-.9 6-2v-4.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-serif text-lg text-cream">{ed.school}</p>
                  <p className="text-sm text-slateish">{ed.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TimelineItem({
  role,
  index,
}: {
  role: (typeof timeline)[number];
  index: number;
}) {
  const side = index % 2 === 0;

  return (
    <div
      className={`relative sm:grid sm:grid-cols-2 sm:gap-10 ${
        side ? "" : "sm:[&>*:first-child]:col-start-2"
      }`}
    >
      {/* Node */}
      <span className="absolute left-0 top-1.5 z-10 flex h-3.5 w-3.5 -translate-x-[3px] items-center justify-center sm:left-1/2 sm:-translate-x-1/2">
        <span className="absolute h-3.5 w-3.5 rounded-full bg-gold/30" />
        <span className="relative h-2 w-2 rounded-full bg-gold ring-4 ring-ink" />
      </span>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`ml-8 sm:ml-0 ${
          side ? "sm:pr-12 sm:text-right" : "sm:col-start-2 sm:pl-12"
        }`}
      >
        <div className="card-surface rounded-2xl p-5 sm:p-6">
          <div
            className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
              side ? "sm:justify-end" : ""
            }`}
          >
            <h3 className="font-serif text-xl font-medium text-cream">
              {role.company}
            </h3>
            <span className="rounded-full bg-gold/10 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-gold-light">
              {role.period}
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-gold/90">{role.title}</p>
          {role.location && (
            <p className="mt-0.5 text-xs text-slateish/70">{role.location}</p>
          )}
          <ul
            className={`mt-4 space-y-2 ${side ? "sm:ml-auto" : ""}`}
          >
            {role.highlights.map((h) => (
              <li
                key={h}
                className={`text-[13.5px] leading-relaxed text-slateish ${
                  side ? "sm:text-right" : ""
                }`}
              >
                {h}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
