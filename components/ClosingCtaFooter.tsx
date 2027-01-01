import Link from "next/link";
import AddToChrome from "./AddToChrome";

export default function ClosingCtaFooter() {
  return (
    <footer className="px-5 pb-10 pt-5 text-center md:px-6 md:pb-14 md:pt-10">
      <h2 className="text-balance text-[34px] font-medium leading-[1.06] tracking-[-0.045em] md:text-[clamp(34px,4.6vw,60px)]">
        Your next chat
        <br />
        already has a folder.
      </h2>
      <div className="mt-8">
        <AddToChrome />
      </div>
      <nav
        aria-label="Footer"
        className="mt-[52px] flex items-center justify-center gap-[18px] text-[15px] text-neutral-600 md:mt-[72px]"
      >
        <Link href="/legal/terms" className="transition-colors hover:text-foreground">
          Terms of service
        </Link>
        <span aria-hidden className="size-1 rounded-full bg-[#a6a6a6]" />
        <Link href="/legal/privacy" className="transition-colors hover:text-foreground">
          Privacy Policy
        </Link>
      </nav>
    </footer>
  );
}
