"use client";

import { motion } from "framer-motion";
import { clients } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Clients() {
  return (
    <section
      id="clients"
      className="relative scroll-mt-24 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Who I work with"
          title="Built for organizations serious about their people."
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-slateish sm:text-base">
            The practice spans industries and stages — from founder-led SMEs
            professionalising their people practices to PE portfolio companies,
            high-growth startups, and global capability centres.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-3">
          {clients.map((c, i) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
              className="group relative cursor-default rounded-full border border-white/10 bg-ink-800/40 px-5 py-3 text-sm text-slateish transition-colors duration-300 hover:border-gold/40 hover:text-cream"
            >
              <span className="mr-2 text-gold/70 transition-colors group-hover:text-gold">
                —
              </span>
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
