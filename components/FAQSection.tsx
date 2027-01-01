"use client";

import { useState } from "react";
import FAQItem from "./FAQItem";
import { faqs } from "@/lib/data";

const CONTACT_EMAIL = "emirhankeskindev@gmail.com";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="mx-auto max-w-[1128px] scroll-mt-24 px-5 pb-24 md:px-6 md:pb-[120px]">
      <h2 className="mb-7 text-[27px] font-medium leading-[1.1] tracking-[-0.045em] md:text-[40px]">
        Good to know
      </h2>
      <div>
        {faqs.map((faq, index) => (
          <FAQItem
            key={faq.question}
            index={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
      <p className="mt-6 text-[15px] text-neutral-600">
        Something else?{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </section>
  );
};

export default FAQSection;
