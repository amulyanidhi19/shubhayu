"use client";

/**
 * Animated gradient-mesh backdrop (pure CSS, GPU-friendly).
 * Sits behind the hero. Motion pauses under prefers-reduced-motion via Tailwind.
 */
export default function AuroraBg() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#1b2557_0%,#0e1430_55%,#080c1f_100%)]" />

      {/* Aurora blobs */}
      <div className="absolute left-[8%] top-[6%] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(46,59,128,0.55),transparent_62%)] blur-3xl motion-safe:animate-aurora" />
      <div className="absolute right-[4%] top-[18%] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.16),transparent_60%)] blur-3xl motion-safe:animate-aurora2" />
      <div className="absolute bottom-[-10%] left-[30%] h-[42vw] w-[42vw] rounded-full bg-[radial-gradient(circle,rgba(35,47,107,0.5),transparent_62%)] blur-3xl motion-safe:animate-aurora" />

      {/* Fine grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,241,234,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,234,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(120% 80% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(120% 80% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      {/* Bottom fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
