"use client";

import { Plus } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}

const FAQItem = ({ question, answer, isOpen, onClick, index }: FAQItemProps) => {
  return (
    <div className="border-b border-[#e5e5e5]">
      <h3>
        <button
          type="button"
          onClick={onClick}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${index}`}
          className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-[17px] font-medium tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:text-[clamp(17px,1.6vw,20px)]"
        >
          {question}
          <Plus
            aria-hidden
            className={`size-[18px] shrink-0 text-neutral-600 transition-transform duration-300 motion-reduce:transition-none ${
              isOpen ? "rotate-45" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={`faq-answer-${index}`}
        className={`grid transition-[grid-template-rows,visibility] duration-[400ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
          isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <p className="min-h-0 max-w-[62ch] overflow-hidden text-neutral-600 after:block after:h-[22px] after:content-['']">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default FAQItem;
