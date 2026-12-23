import type { Metadata } from "next";
import GoBackButton from "@/components/GoBackButton";
import {
  StatusActions,
  StatusContent,
  StatusHeader,
  StatusPage,
} from "@/components/StatusPage";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found - Gemfolders" };

export default function NotFound() {
  return (
    <StatusPage>
      <StatusContent>
        <StatusHeader
          title="Page not found"
          text="This page doesn't exist or has moved."
        />
        <StatusActions>
          <Button as="a" href="/" className="min-h-13 px-6">
            Go to homepage
          </Button>
          <GoBackButton />
        </StatusActions>
      </StatusContent>
    </StatusPage>
  );
}
