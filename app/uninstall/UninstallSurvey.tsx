"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import icon from "@/app/icon.png";
import { Button } from "@/components/ui/button";
import { captureEvent } from "@/lib/analytics";

const STORE_URL =
  "https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi";

const REASONS = [
  { value: "didnt_work", label: "Didn't work" },
  { value: "dont_need", label: "Don't need it" },
  { value: "too_expensive", label: "Too expensive" },
  { value: "stopped_gemini", label: "Stopped using Gemini" },
  { value: "other_tool", label: "Found another tool" },
  { value: "other", label: "Other" },
] as const;

type Reason = (typeof REASONS)[number]["value"];

const VERSION_RE = /^\d+(\.\d+){0,3}$/;
const BROWSERS = new Set(["chrome", "edge", "firefox"]);

function parseDays(raw: string | null): number | undefined {
  if (raw === null || !/^\d{1,5}$/.test(raw)) return undefined;
  return Number(raw);
}

export default function UninstallSurvey() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  // A ref, so a fast double tap can't send twice before the re-render.
  const sent = useRef(false);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) thanksRef.current?.focus();
  }, [submitted]);

  const submit = (reason: Reason) => {
    if (sent.current) return;
    sent.current = true;

    const properties: Record<string, unknown> = { reason };

    const days = parseDays(searchParams.get("d"));
    if (days !== undefined) properties.days_since_install = days;

    const version = searchParams.get("v");
    if (version && VERSION_RE.test(version)) properties.version = version;

    const browser = searchParams.get("b")?.toLowerCase();
    if (browser && BROWSERS.has(browser)) properties.browser = browser;

    captureEvent("uninstall_survey_submitted", properties);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3.5 text-center">
        <Check aria-hidden="true" strokeWidth={2.5} className="h-7 w-7 text-primary" />
        <h1
          ref={thanksRef}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight outline-none"
        >
          Thank you
        </h1>
        <p className="max-w-sm text-foreground/75">
          Your answer helps us make Gemfolders better.
        </p>
        <Button
          as="a"
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          className="mt-2 min-h-11 bg-white"
        >
          Reinstall
        </Button>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-[640px] flex-col items-center gap-9 text-center">
      <div className="flex flex-col items-center gap-3.5">
        <Image src={icon} alt="Gemfolders" priority sizes="64px" className="h-16 w-16 object-contain" />
        <h1 id="uninstall-question" className="text-4xl font-bold tracking-tight">
          Why did you leave?
        </h1>
        <p className="text-[17px] text-foreground/75">
          Tap a reason and you&apos;re done. It&apos;s anonymous.
        </p>
      </div>

      <div
        role="group"
        aria-labelledby="uninstall-question"
        className="flex flex-wrap justify-center gap-3"
      >
        {REASONS.map(({ value, label }) => (
          <Button
            key={value}
            type="button"
            variant="outline"
            onClick={() => submit(value)}
            className="min-h-13 cursor-pointer bg-white px-6 hover:border-primary"
          >
            {label}
          </Button>
        ))}
      </div>

      <p className="text-[15px] text-foreground/75">
        Uninstalled by mistake?{" "}
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground underline underline-offset-2 hover:text-primary"
        >
          Reinstall Gemfolders
        </a>
      </p>
    </div>
  );
}
