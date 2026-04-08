"use client";

import { motion, useReducedMotion } from "framer-motion";

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Manifesto() {
  const reducedMotion = useReducedMotion();

  const fadeIn = reducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      };

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-[#0A0A0A] px-6 py-24">
      {/* Manifesto phrase */}
      <motion.p
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
        className="text-center text-2xl font-light lowercase tracking-[0.15em] text-[var(--color-muted)] sm:text-3xl md:text-4xl"
      >
        crafted by light.
      </motion.p>

      {/* Bottom section: Instagram + Copyright */}
      <motion.footer
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
        className="absolute bottom-8 flex flex-col items-center gap-6 sm:bottom-12"
      >
        {/* Instagram */}
        <a
          href="https://www.instagram.com/sinnersorcery"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--color-muted)] transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          aria-label="SINNERSORCERY en Instagram"
        >
          <InstagramIcon />
        </a>

        {/* Copyright */}
        <p className="text-xs tracking-widest text-[var(--color-muted)]/60">
          &copy; SINNERSORCERY 2026
        </p>

        {/* Builder credit */}
        <p className="text-[10px] tracking-wide text-[var(--color-muted)]/30">
          Built with Claude Web Builder by{" "}
          <a
            href="https://tododeia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--color-muted)]/20 underline-offset-2 transition-colors duration-300 hover:text-[var(--color-muted)]/60"
          >
            Tododeia
          </a>
        </p>
      </motion.footer>
    </section>
  );
}
