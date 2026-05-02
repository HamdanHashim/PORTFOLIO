"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const roles = ["Graphic Designer", "3D & Motion", "AI Artist"];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Scene />
      </div>

      <div className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 md:px-10 md:pt-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.25em] text-white/70 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-azure-400 shadow-[0_0_12px_#5aa9ff]" />
          Portfolio · 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.05 }}
          className="font-display text-balance text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Crafting visuals at
          <br />
          the edge of{" "}
          <span className="bg-gradient-to-r from-azure-400 via-glow to-white bg-clip-text text-transparent">
            design
          </span>{" "}
          &{" "}
          <span className="bg-gradient-to-r from-white via-glow to-azure-500 bg-clip-text text-transparent">
            motion
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.18 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          I&apos;m Hamdan Hashim — a graphic designer working across 3D, motion,
          and AI-driven imagery. I help brands tell richer stories through
          cinematic visuals and considered systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.28 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group relative inline-flex items-center gap-3 rounded-full bg-azure-500 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(47,123,255,0.8)] transition hover:bg-azure-400"
          >
            View work
            <span className="transition group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/80 backdrop-blur transition hover:border-white/30 hover:text-white"
          >
            Get in touch
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.3em] text-white/50"
        >
          {roles.map((r, i) => (
            <li key={r} className="flex items-center gap-3">
              <span className="text-azure-400">{String(i + 1).padStart(2, "0")}</span>
              {r}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-white/40"
      >
        scroll
        <span className="ml-2 inline-block h-3 w-px bg-white/30 align-middle" />
      </motion.div>
    </section>
  );
}
