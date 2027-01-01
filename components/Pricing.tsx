"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { pricingPlans } from "@/lib/data";
import { triggerPricingPurchase } from "@/lib/pricing-purchase";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const ROLL_MS = 1500;

const COPY: Record<string, { bill: string; cta: string; note: string }> = {
  Lifetime: {
    bill: "One-time payment, no subscription",
    cta: "Get lifetime access",
    note: "Pay once, yours for good",
  },
  Monthly: {
    bill: "Per month, billed monthly",
    cta: "Subscribe monthly",
    note: "Cancel anytime",
  },
};

/** Whole dollars of a price like "$29.99". */
const dollars = (price: string) => Math.floor(Number(price.replace("$", "")));

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

/** Places the two digit wheels for a (possibly fractional) dollar value. */
function place(wheels: (HTMLSpanElement | null)[], value: number) {
  const ones = value % 10;
  const tens = Math.floor(value / 10) + Math.max(0, ones - 9);
  [tens, ones].forEach((position, w) => {
    const wheel = wheels[w];
    if (!wheel) return;
    [...wheel.children].forEach((digit, d) => {
      const offset = ((((d - position + 5) % 10) + 10) % 10) - 5;
      (digit as HTMLElement).style.transform = `translateY(${offset * 100}%)`;
    });
  });
  // The tens wheel closes up when the price drops to one digit.
  const open = clamp((value - 4) / 6);
  const first = wheels[0];
  if (first) {
    first.style.width = `${0.62 * open}em`;
    first.style.opacity = String(open);
  }
}

const Pricing = () => {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const plan = pricingPlans[activeIndex];
  const copy = COPY[plan.name];
  const wheels = useRef<(HTMLSpanElement | null)[]>([]);
  const current = useRef(dollars(pricingPlans[0].price));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const from = current.current;
    const to = dollars(plan.price);
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = reducedMotion ? 1 : clamp((now - start) / ROLL_MS);
      current.current = from + (to - from) * easeInOut(t);
      place(wheels.current, current.current);
      if (t < 1) frame = requestAnimationFrame(step);
      else current.current = to;
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [plan.price, reducedMotion]);

  const select = (index: number) => {
    setActiveIndex(index);
    tabs.current[index]?.focus();
  };

  return (
    <section id="pricing" className="mx-auto max-w-[1128px] scroll-mt-24 px-5 py-20 md:px-6 md:py-24">
      <div className="grid gap-4 rounded-[26px] bg-[#ececec] p-3 md:grid-cols-2 md:rounded-[36px] md:p-[22px]">
        <div className="flex flex-col items-start justify-between gap-10 px-5 py-7">
          <div>
            <h2 className="text-[27px] font-medium leading-[1.1] tracking-[-0.045em] md:text-[40px]">
              Simple pricing
            </h2>
            <p className="mt-4 max-w-[40ch] text-pretty text-[17px] text-neutral-600">
              Choose the plan that fits your workflow. No hidden fees.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Plan"
            className="inline-flex rounded-3xl bg-[#dcdcdc] p-1"
          >
            {pricingPlans.map((p, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={p.name}
                  ref={(el) => {
                    tabs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      select((index + 1) % pricingPlans.length);
                    }
                  }}
                  className={`h-[38px] cursor-pointer rounded-[20px] px-[18px] text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selected
                      ? "bg-white text-foreground shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                      : "text-neutral-600"
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[18px] bg-white p-[26px] md:rounded-[20px] md:p-[30px]">
          <span className="sr-only" aria-live="polite">
            {plan.price}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex text-[64px] font-semibold leading-[1.1] tracking-[-0.045em] tabular-nums md:text-[76px]"
          >
            $
            {[0, 1].map((w) => (
              <span
                key={w}
                ref={(el) => {
                  wheels.current[w] = el;
                }}
                className="relative block h-[1.1em] w-[.62em] overflow-hidden"
              >
                {DIGITS.map((d) => (
                  <b
                    key={d}
                    className="absolute inset-0 text-center font-semibold tracking-normal"
                  >
                    {d}
                  </b>
                ))}
              </span>
            ))}
            .99
          </span>
          <p className="min-h-12 text-neutral-600 sm:min-h-0">{copy.bill}</p>
          <button
            type="button"
            onClick={() => triggerPricingPurchase(plan.name)}
            className="mt-8 flex h-[50px] w-full cursor-pointer items-center justify-center rounded-full bg-primary text-[15px] font-medium text-white transition-colors hover:bg-[#1883fe] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {copy.cta}
          </button>
          <p className="mt-3 text-center text-sm text-neutral-600">
            <span className="block">{copy.note}</span>
            <span className="block">
              Or try Pro free for 7 days from inside the extension.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
