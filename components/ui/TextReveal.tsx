"use client";

import { motion, useReducedMotion } from "framer-motion";

type TextRevealProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  stagger?: number;
  delay?: number;
};

/**
 * Word-by-word masked reveal, line by line.
 * Each line is a clipping mask; words rise into view with a stagger.
 */
export default function TextReveal({
  lines,
  className,
  lineClassName,
  stagger = 0.055,
  delay = 0,
}: TextRevealProps) {
  const reduce = useReducedMotion();

  return (
    <span className={className}>
      {lines.map((line, li) => (
        <span
          key={li}
          className={`block overflow-hidden ${lineClassName ?? ""}`}
        >
          <motion.span
            className="block"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: reduce ? 0 : stagger,
                  delayChildren: delay + li * 0.12,
                },
              },
            }}
          >
            {line.split(" ").map((word, wi) => (
              <span key={wi} className="inline-block overflow-hidden align-top">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 },
                    show: {
                      y: "0%",
                      opacity: 1,
                      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {word}
                  {wi < line.split(" ").length - 1 ? " " : ""}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
