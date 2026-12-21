"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { captureEvent } from "@/lib/analytics";

const STORE_URL =
  "https://chromewebstore.google.com/detail/gemini-folders-bookmarks/dnlonnjaceadodcffgillnlkgfoaclfi";

const MAX_COMMENT_LENGTH = 500;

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
  const [reason, setReason] = useState<Reason | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reason) return;

    const properties: Record<string, unknown> = {
      reason,
      has_comment: comment.trim().length > 0,
    };

    const days = parseDays(searchParams.get("d"));
    if (days !== undefined) properties.days_since_install = days;

    const version = searchParams.get("v");
    if (version && VERSION_RE.test(version)) properties.version = version;

    const browser = searchParams.get("b")?.toLowerCase();
    if (browser && BROWSERS.has(browser)) properties.browser = browser;

    // The comment text itself is intentionally never sent or stored.
    captureEvent("uninstall_survey_submitted", properties);
    setComment("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center space-y-8 max-w-md">
        <div className="rounded-full bg-green-100 p-6">
          <CheckCircle2 className="h-16 w-16 text-green-600" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Thank you</h1>
          <p className="text-muted-foreground text-lg">
            Your feedback helps us make Gemfolders better. If you ever want it
            back, your folders are just one click away.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button as="a" href="/" variant="outline" size="lg">
            Return to Website
          </Button>
          <Button
            as="a"
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white border-transparent"
          >
            Reinstall Gemfolders
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg space-y-8">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Sorry to see you go
        </h1>
        <p className="text-muted-foreground text-lg">
          Gemfolders has been uninstalled. Would you tell us why? It takes a few
          seconds and is completely anonymous.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <fieldset className="space-y-3">
          <legend className="mb-3 font-semibold">
            What was the main reason?
          </legend>
          {REASONS.map((r) => (
            <label
              key={r.value}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                reason === r.value
                  ? "border-blue-600 bg-blue-50"
                  : "border-border hover:bg-muted"
              }`}
            >
              <input
                type="radio"
                name="reason"
                value={r.value}
                checked={reason === r.value}
                onChange={() => setReason(r.value)}
                className="h-4 w-4 accent-blue-600"
              />
              <span>{r.label}</span>
            </label>
          ))}
        </fieldset>

        <div className="space-y-2">
          <label htmlFor="comment" className="font-semibold">
            Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value.slice(0, MAX_COMMENT_LENGTH))}
            maxLength={MAX_COMMENT_LENGTH}
            rows={4}
            className="w-full resize-none rounded-2xl border border-border bg-transparent px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <p className="flex justify-between gap-4 text-xs text-muted-foreground">
            <span>
              We only record that a comment was written; the text itself is
              never sent or stored.
            </span>
            <span className="shrink-0">
              {comment.length}/{MAX_COMMENT_LENGTH}
            </span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button type="submit" size="lg" disabled={!reason}>
            Send feedback
          </Button>
          <Button as="a" href={STORE_URL} target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
            Reinstall
          </Button>
        </div>
      </form>
    </div>
  );
}
