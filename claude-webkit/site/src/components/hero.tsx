"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reducedMotion = useReducedMotion();

  const fadeUp = reducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      };

  return (
    <section className="relative flex h-dvh w-full items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video/stars.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center sm:gap-8">
        {/* CTA Button — above title */}
        <motion.a
          href="https://sinnersorcery.com"
          target="_blank"
          rel="noopener noreferrer"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="group inline-flex items-center justify-center border border-[var(--color-accent)] bg-transparent px-8 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)] transition-all duration-300 hover:bg-[var(--color-accent)] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] sm:px-10 sm:py-4 sm:text-sm"
        >
          COMPRAR YA AW26
        </motion.a>

        {/* Brand name */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="text-4xl font-bold uppercase tracking-[0.2em] text-white sm:text-6xl md:text-7xl lg:text-8xl"
          style={{
            fontSize: "clamp(2rem, 8vw, 6rem)",
            letterSpacing: "0.2em",
          }}
        >
          SINNERSORCERY&trade;
        </motion.h1>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <motion.div
            animate={reducedMotion ? {} : { y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
