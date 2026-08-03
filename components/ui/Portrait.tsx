"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site, pedigree } from "@/lib/content";

/**
 * Portrait frame.
 * Shows /headshot.jpg when present; otherwise a refined typographic fallback.
 * Drop a file named `headshot.jpg` into /public to activate the photo.
 */
export default function Portrait() {
  const [ok, setOk] = useState(true);
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      {/* Floating credential chips */}
      {!reduce && (
        <>
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute -left-4 top-10 z-20 hidden rounded-2xl glass px-4 py-3 shadow-xl lg:block"
          >
            <p className="text-[10px] uppercase tracking-widest text-gold">
              Most recently
            </p>
            <p className="mt-0.5 font-serif text-sm text-cream">
              Chief People Officer, Zeta
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.25, duration: 0.6 }}
            className="absolute -right-3 bottom-16 z-20 hidden rounded-2xl glass px-4 py-3 shadow-xl lg:block"
          >
            <p className="text-[10px] uppercase tracking-widest text-gold">
              Educated at
            </p>
            <p className="mt-0.5 font-serif text-sm text-cream">XLRI Jamshedpur</p>
          </motion.div>
        </>
      )}

      {/* Gold ring + frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-gold/25">
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-ink-700 via-ink-800 to-ink" />

        {ok ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/headshot.jpg"
            alt={`${site.name}, ${site.role}`}
            onError={() => setOk(false)}
            className="relative z-10 h-full w-full object-cover object-center"
          />
        ) : (
          <Fallback />
        )}

        {/* Warm wash — harmonises the photo's cool backdrop with the palette */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-copper/20 via-transparent to-gold/15 mix-blend-soft-light" />

        {/* Sheen */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-20 rounded-[2rem] ring-1 ring-inset ring-white/10" />
      </div>

      {/* Glow behind */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(circle_at_50%_40%,rgba(207,162,78,0.2),transparent_65%)] blur-2xl" />
    </div>
  );
}

function Fallback() {
  return (
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-8 text-center">
      <div className="grain absolute inset-0 rounded-[2rem]" />
      <span className="font-serif text-7xl font-medium text-gradient-gold">SS</span>
      <p className="mt-4 font-serif text-lg text-cream">Shubhayu Sengupta</p>
      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slateish">
        Talent Advisor
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-1.5">
        {pedigree.slice(0, 5).map((p) => (
          <span
            key={p}
            className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slateish"
          >
            {p}
          </span>
        ))}
      </div>
      <p className="mt-6 text-[10px] text-slateish/60">
        Add <code className="text-gold/80">/public/headshot.jpg</code> to show a photo
      </p>
    </div>
  );
}
