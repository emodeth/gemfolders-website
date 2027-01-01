"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  featureBlockViewport,
  featureMediaVariants,
} from "@/lib/feature-motion";

const VideoSection = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="demo" className="px-4 pt-12 md:px-6 md:pt-[60px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={featureBlockViewport}
        variants={featureMediaVariants(prefersReducedMotion)}
        className="mx-auto aspect-video max-w-[1120px] overflow-hidden rounded-[14px] bg-[#dbe6f4] ring-1 ring-[rgba(15,20,40,0.08)] md:rounded-[20px]"
      >
        <video
          src="/videos/gemfolders_video_hero.mp4"
          poster="/images/hero-poster.jpg"
          autoPlay={!prefersReducedMotion}
          controls={Boolean(prefersReducedMotion)}
          loop
          muted
          playsInline
          aria-label="Gemfolders inside Gemini: adding a folder, dragging a chat into it, recoloring and reordering folders in the side panel, and inserting a saved prompt"
          className="h-full w-full object-cover"
        />
      </motion.div>
    </section>
  );
};

export default VideoSection;
