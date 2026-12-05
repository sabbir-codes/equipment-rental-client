"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { siteBackground } from "@/content/home";

/**
 * Fixed photo behind every page. A strong theme-colored tint keeps text and cards readable
 * in light and dark mode; Motion fades it in and slowly drifts it (the root MotionProvider
 * turns the drift off when the OS asks for reduced motion).
 */
export function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: [1.04, 1.12] }}
          transition={{
            opacity: { duration: 1.2, ease: "easeOut" },
            scale: { duration: 40, ease: "linear", repeat: Infinity, repeatType: "mirror" },
          }}
        >
          <Image src={siteBackground.src} alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-background/88" />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-transparent to-background/70" />
      </div>
  );
}
