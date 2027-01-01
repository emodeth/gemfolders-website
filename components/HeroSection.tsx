"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  heroBodyVariants,
  heroContainerVariants,
  heroCtaVariants,
  heroTitleContainerVariants,
  heroTitleLineVariants,
} from "@/lib/hero-motion";
import AddToChrome from "./AddToChrome";

/** A word of the headline on a small white tile, with its icon. */
const Chip = ({ children }: { children: ReactNode }) => (
  <span className="mx-[.04em] inline-flex items-center gap-[.16em] whitespace-nowrap rounded-[.2em] bg-white pl-[.16em] pr-[.2em] leading-[1.04] shadow-[0_0_0_1px_#dcdcdc,0_.03em_.06em_rgba(15,20,25,.08)]">
    {children}
  </span>
);

const FolderGlyph = () => (
  <svg viewBox="0 0 48 40" aria-hidden="true" className="h-[.6em] w-[.72em] shrink-0">
    <path
      fill="#07f"
      d="M3 9a6 6 0 0 1 6-6h9.5c1.900 0 3.600.9 4.700 2.400L25 8h14a6 6 0 0 1 6 6v17a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z"
    />
    <path
      fill="#fff"
      fillOpacity=".26"
      d="M3 16a3 3 0 0 1 3-3h36a3 3 0 0 1 3 3v15a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z"
    />
  </svg>
);

const BookmarkGlyph = () => (
  <svg viewBox="4 2 16 20" aria-hidden="true" className="h-[.58em] w-[.46em] shrink-0">
    <path fill="#ffa000" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
);

const HeroSection = () => {
  const prefersReducedMotion = useReducedMotion();
  const line = heroTitleLineVariants(prefersReducedMotion);

  return (
    <section id="hero" className="px-4 pt-32 text-center md:px-6 md:pt-40">
      <motion.header
        className="mx-auto flex max-w-[1120px] flex-col items-center"
        initial="hidden"
        animate="visible"
        variants={heroContainerVariants(prefersReducedMotion)}
      >
        <motion.h1
          variants={heroTitleContainerVariants(prefersReducedMotion)}
          aria-label="Organize Gemini with folders and bookmarks that stay put."
          className="text-[clamp(25px,6.9vw,68px)] font-medium leading-[1.16] tracking-[-0.045em] text-foreground"
        >
          <motion.span variants={line} className="inline-block">
            Organize Gemini with
          </motion.span>
          <br />
          <motion.span variants={line} className="inline-block">
            <Chip>
              <FolderGlyph />
              folders
            </Chip>{" "}
            and{" "}
            <Chip>
              <BookmarkGlyph />
              bookmarks
            </Chip>
          </motion.span>
          <br />
          <motion.span variants={line} className="inline-block">
            that stay put.
          </motion.span>
        </motion.h1>

        <motion.p
          variants={heroBodyVariants(prefersReducedMotion)}
          className="mt-4 max-w-[50ch] text-pretty text-[17px] leading-normal text-neutral-600"
        >
          A free Chrome extension. Drag chats into colored folders, bookmark
          the ones you reopen, and find it all on every computer.
        </motion.p>

        <motion.div
          variants={heroCtaVariants(prefersReducedMotion)}
          className="mt-7"
        >
          <AddToChrome />
        </motion.div>
      </motion.header>
    </section>
  );
};

export default HeroSection;
