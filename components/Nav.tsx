"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { nav, site } from "@/lib/content";
import Monogram from "./ui/Monogram";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div className="mx-auto max-w-content px-5 sm:px-8">
          <div
            className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
              scrolled ? "glass shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]" : ""
            }`}
          >
            <a
              href="#top"
              className="flex items-center gap-3 pl-1"
              aria-label="Home"
            >
              <Monogram className="h-8 w-8" />
              <span className="hidden font-serif text-[15px] font-medium tracking-tight text-cream sm:block">
                {site.name}
                <span className="text-gold">.</span>
              </span>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] tracking-wide transition-colors duration-300 ${
                    active === item.href.slice(1)
                      ? "text-gold-light"
                      : "text-slateish hover:text-cream"
                  }`}
                >
                  {active === item.href.slice(1) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.06]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="hidden rounded-full bg-gold px-5 py-2 text-[13px] font-medium text-ink transition-colors duration-300 hover:bg-gold-light md:inline-block"
            >
              Let’s talk
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-cream md:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              <div className="space-y-1.5">
                <span
                  className={`block h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "translate-y-[3px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "-translate-y-[3px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-gold-light via-gold to-transparent"
        />
      </motion.header>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-40 md:hidden"
      >
        <div
          className="absolute inset-0 bg-ink/80 backdrop-blur-md"
          onClick={() => setOpen(false)}
        />
        <motion.nav
          animate={{ y: open ? 0 : -20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-5 mt-24 rounded-3xl glass p-6"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3.5 font-serif text-lg text-cream last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-gold py-3 text-center text-sm font-medium text-ink"
          >
            Let’s talk
          </a>
        </motion.nav>
      </motion.div>
    </>
  );
}
