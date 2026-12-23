import type { Metadata } from "next";
import { Suspense } from "react";
import { StatusPage } from "@/components/StatusPage";
import UninstallSurvey from "./UninstallSurvey";

export const metadata: Metadata = {
  title: "Sorry to see you go - Gemfolders",
  description: "Tell us why you uninstalled Gemfolders.",
  robots: { index: false, follow: false },
};

export default function UninstallPage() {
  return (
    <StatusPage>
      <Suspense fallback={null}>
        <UninstallSurvey />
      </Suspense>
    </StatusPage>
  );
}
