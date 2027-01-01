"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { closingSection, socialProof } from "@/lib/data";

const REVIEWS = socialProof.testimonials;
const ROTATE_MS = 5000;

/**
 * Two reviews are on screen and the rest wait. Every few seconds one card
 * swaps to a waiting review, so the same review never shows twice in a row.
 */
const Reviews = () => {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState<[number, number]>([0, 1]);
  const waiting = useRef(REVIEWS.map((_, i) => i).slice(2));
  const turn = useRef(1);
  const paused = useRef(false);

  useEffect(() => {
    if (reducedMotion || REVIEWS.length < 3) return;
    const timer = setInterval(() => {
      if (paused.current || document.hidden) return;
      const slot = turn.current;
      turn.current = 1 - slot;
      setShown((current) => {
        const next = waiting.current.shift();
        if (next === undefined) return current;
        waiting.current.push(current[slot]);
        const copy: [number, number] = [...current];
        copy[slot] = next;
        return copy;
      });
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const pause = (value: boolean) => () => {
    paused.current = value;
  };

  return (
    <section
      id="reviews"
      aria-label="What people say"
      className="mx-auto max-w-[1128px] px-5 md:px-6"
      onPointerEnter={pause(true)}
      onPointerLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
    >
      <div className="grid gap-4 md:grid-cols-[7fr_5fr]">
        {shown.map((reviewIndex, slot) => {
          const review = REVIEWS[reviewIndex];
          return (
            <figure
              key={slot}
              className={`flex min-h-[240px] flex-col rounded-[26px] p-[26px] text-lg font-medium leading-[1.32] tracking-[-0.03em] md:min-h-[250px] md:rounded-[30px] md:p-[30px] md:text-[clamp(18px,1.7vw,22px)] ${
                slot === 0 ? "bg-primary text-white" : "bg-[#f0f0f0]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={reviewIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-1 flex-col justify-between gap-7"
                >
                  <blockquote>{review.quote}</blockquote>
                  <figcaption className="text-[15px] font-normal tracking-[-0.01em]">
                    {review.name}, {review.role}
                  </figcaption>
                </motion.div>
              </AnimatePresence>
            </figure>
          );
        })}
      </div>
      <div className="mt-5 flex justify-end">
        <a
          href={closingSection.chromeStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[15px] font-medium transition-colors hover:text-primary"
        >
          Read reviews on the Chrome Web Store
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
};

export default Reviews;
