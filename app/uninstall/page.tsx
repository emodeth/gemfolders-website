import type { Metadata } from "next";
import { Suspense } from "react";
import UninstallSurvey from "./UninstallSurvey";

export const metadata: Metadata = {
  title: "Sorry to see you go - Gemfolders",
  description: "Tell us why you uninstalled Gemfolders.",
  robots: { index: false, follow: false },
};

export default function UninstallPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center w-full px-6 py-16">
      <Suspense fallback={null}>
        <UninstallSurvey />
      </Suspense>
    </main>
  );
}
