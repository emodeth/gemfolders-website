import type { Metadata } from "next";
import { Check, ExternalLink } from "lucide-react";
import {
  StatusActions,
  StatusContent,
  StatusHeader,
  StatusPage,
} from "@/components/StatusPage";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thanks for your purchase - Gemfolders",
  robots: { index: false, follow: false },
};

// The value comes from the address bar, so only show something ID-shaped.
const CHECKOUT_ID_RE = /^[\w-]{1,64}$/;

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { checkout_id: checkoutId } = await searchParams;
  const orderId =
    typeof checkoutId === "string" && CHECKOUT_ID_RE.test(checkoutId)
      ? checkoutId
      : null;

  return (
    <StatusPage>
      <StatusContent>
        <StatusHeader
          title="Thanks for your purchase"
          text="Pro turns on by itself in your Gemfolders account."
          badge={
            <span className="absolute -bottom-2 -right-2.5 flex h-[30px] w-[30px] items-center justify-center rounded-full border-[3px] border-background bg-primary text-white">
              <Check aria-hidden="true" strokeWidth={3.5} className="h-[15px] w-[15px]" />
            </span>
          }
        />
        <StatusActions>
          <Button as="a" href="https://gemini.google.com/" className="min-h-13 px-6">
            Open Gemini
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </Button>
          <Button
            as="a"
            href="/"
            variant="outline"
            className="min-h-13 bg-white px-6 hover:border-primary"
          >
            Go to website
          </Button>
        </StatusActions>
        {orderId && (
          <p className="text-sm text-foreground/75 [overflow-wrap:anywhere]">
            Order ID: {orderId}
          </p>
        )}
      </StatusContent>
    </StatusPage>
  );
}
