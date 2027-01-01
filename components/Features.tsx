"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Bookmark,
  ChevronDown,
  ChevronRight,
  GripVertical,
  MessageSquareText,
} from "lucide-react";

const PURPLE = "#512da8";
const BLUE = "#0288d1";
const GREEN = "#388e3c";
const ORANGE = "#a85200";

/* Small stand-ins for the extension's own rows, so the cards show the real thing. */
const FolderRow = ({
  name,
  color,
  count,
  open = false,
}: {
  name: string;
  color: string;
  count: number;
  open?: boolean;
}) => {
  const Chevron = open ? ChevronDown : ChevronRight;
  return (
    <div className="flex h-7 items-center gap-1 whitespace-nowrap">
      <GripVertical className="size-3.5 shrink-0 text-neutral-400" />
      <Chevron className="size-3.5 shrink-0 text-neutral-600" />
      <span
        className="flex h-7 min-w-0 flex-1 items-center justify-between rounded-md px-2 font-semibold text-white"
        style={{ background: color }}
      >
        {name}
        <small className="text-xs font-semibold">{count} items</small>
      </span>
    </div>
  );
};

const ChatRow = ({ name }: { name: string }) => (
  <div className="flex h-7 items-center gap-1.5 whitespace-nowrap pl-6 font-medium">
    <GripVertical className="size-3.5 shrink-0 text-neutral-400" />
    <MessageSquareText className="size-3.5 shrink-0 text-neutral-600" />
    <span className="truncate">{name}</span>
  </div>
);

const BookmarkRow = ({ name }: { name: string }) => (
  <div className="flex h-7 items-center gap-2 whitespace-nowrap rounded-md bg-[#f2f0f0] pl-2 pr-2">
    <MessageSquareText className="size-3.5 shrink-0" />
    <span className="min-w-0 flex-1 truncate font-semibold">{name}</span>
    <Bookmark className="size-3.5 shrink-0 fill-current" />
  </div>
);

const PromptRow = ({ title, text }: { title: string; text: string }) => (
  <div className="rounded-xl bg-[#f4f4f4] px-3 py-2.5">
    <b className="block font-medium">{title}</b>
    <small className="block text-xs leading-4 text-[#5f6368]">{text}</small>
  </div>
);

const CARDS: { title: string; body: ReactNode }[] = [
  {
    title: "Folders",
    body: (
      <>
        <FolderRow name="Thesis" color={PURPLE} count={3} open />
        <ChatRow name="Survey design basics" />
        <ChatRow name="Methods chapter" />
        <ChatRow name="Literature review" />
        <FolderRow name="Client work" color={BLUE} count={2} open />
        <ChatRow name="Kickoff email" />
        <ChatRow name="Invoice wording" />
        <FolderRow name="Travel" color={GREEN} count={2} />
      </>
    ),
  },
  {
    title: "Bookmarks",
    body: (
      <>
        <BookmarkRow name="Literature review" />
        <BookmarkRow name="Kickoff email" />
        <BookmarkRow name="Compound interest" />
        <BookmarkRow name="Weekly meal plan" />
        <BookmarkRow name="Survey tools" />
      </>
    ),
  },
  {
    title: "On your other computer",
    body: (
      <>
        <FolderRow name="Side project" color={ORANGE} count={3} />
        <FolderRow name="Thesis" color={PURPLE} count={3} />
        <FolderRow name="Client work" color={BLUE} count={2} />
        <FolderRow name="Travel" color={GREEN} count={2} />
      </>
    ),
  },
  {
    title: "Prompts",
    body: (
      <>
        <PromptRow title="Fix my English" text="Fix the grammar and keep my tone" />
        <PromptRow title="Summarize in 5 bullets" text="Summarize this in five bullets" />
        <PromptRow title="Explain like a tutor" text="Explain this step by step" />
        <PromptRow title="Shorten it" text="Cut this by half" />
      </>
    ),
  },
];

const LINES = [
  "Drag every chat into a folder you named and colored.",
  "Bookmark the ones you keep reopening.",
  "Sign in and find the same folders on every computer.",
  "Press / and drop in a prompt you already wrote.",
];

const Features = () => {
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // The line nearest the middle of the screen is the dark one, so it moves down as you scroll.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight * 0.55;
      let nearest = 0;
      let distance = Infinity;
      lineRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - middle);
        if (d < distance) {
          distance = d;
          nearest = i;
        }
      });
      setActive(nearest);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="features" className="mx-auto max-w-[1128px] scroll-mt-24 px-5 py-[72px] md:px-6 md:py-24">
      <h2 className="text-[27px] font-medium leading-[1.1] tracking-[-0.045em] md:text-[40px]">
        No more lost threads
      </h2>

      <div
        aria-hidden="true"
        className="mt-9 grid grid-cols-[repeat(4,224px)] gap-3.5 overflow-x-auto rounded-3xl bg-[#f0f0f0] px-[18px] pt-[18px] [scrollbar-width:none] md:grid-cols-4 md:overflow-hidden md:rounded-[32px] md:px-6 md:pt-6"
      >
        {CARDS.map((card) => (
          <div
            key={card.title}
            className="h-[330px] overflow-hidden rounded-t-[20px] bg-white px-[18px] pt-5 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none md:h-[350px] md:translate-y-[18px] md:hover:translate-y-0"
          >
            <h3 className="mb-4 text-[15px] font-medium leading-[1.3] tracking-[-0.01em]">
              {card.title}
            </h3>
            <div className="grid select-none gap-1 text-sm leading-5 tracking-normal text-[#1f1f1f]">
              {card.body}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid max-w-[760px] gap-[.5em] text-[22px] font-medium leading-[1.18] tracking-[-0.035em] md:mt-[60px] md:text-[clamp(22px,2.8vw,34px)]">
        {LINES.map((text, i) => (
          <p
            key={text}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            className={`text-balance transition-colors duration-500 motion-reduce:transition-none ${
              i === active ? "text-foreground" : "text-[#b3b3b3]"
            }`}
          >
            {text}
          </p>
        ))}
      </div>
    </section>
  );
};

export default Features;
