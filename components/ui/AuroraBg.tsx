"use client";

/**
 * Animated gradient-mesh backdrop (pure CSS, GPU-friendly).
 * Sits behind the hero. Motion pauses under prefers-reduced-motion via Tailwind.
 */
export default function AuroraBg() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#2c1f15_0%,#17100b_55%,#0d0906_100%)]" />

      {/* Aurora blobs — warm cognac, copper & gold */}
      <div className="absolute left-[8%] top-[6%] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(120,74,42,0.5),transparent_62%)] blur-3xl motion-safe:animate-aurora" />
      <div className="absolute right-[4%] top-[18%] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(207,162,78,0.18),transparent_60%)] blur-3xl motion-safe:animate-aurora2" />
      <div className="absolute bottom-[-10%] left-[30%] h-[42vw] w-[42vw] rounded-full bg-[radial-gradient(circle,rgba(90,54,35,0.5),transparent_62%)] blur-3xl motion-safe:animate-aurora" />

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
