import type { ReactNode } from "react";
import Image from "next/image";
import icon from "@/app/icon.png";

/** Full-screen centred shell for the short, single-purpose pages. */
export function StatusPage({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center w-full px-6 py-8">
      {children}
    </main>
  );
}

export function StatusContent({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full max-w-[640px] flex-col items-center gap-9 text-center">
      {children}
    </div>
  );
}

interface StatusHeaderProps {
  title: string;
  text: string;
  titleId?: string;
  /** Small mark shown over the corner of the icon. */
  badge?: ReactNode;
}

export function StatusHeader({ title, text, titleId, badge }: StatusHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-3.5">
      <div className="relative">
        <Image src={icon} alt="Gemfolders" priority sizes="64px" className="h-16 w-16 object-contain" />
        {badge}
      </div>
      <h1 id={titleId} className="text-4xl font-bold tracking-tight">
        {title}
      </h1>
      <p className="max-w-[480px] text-[17px] text-foreground/75">{text}</p>
    </div>
  );
}

export function StatusActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap justify-center gap-3">{children}</div>;
}
