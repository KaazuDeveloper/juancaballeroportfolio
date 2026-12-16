"use client";

import type { ReactNode } from "react";

export const ease = [0.25, 0.1, 0.25, 1] as const;

export function PillButton({
  href,
  children,
  variant = "filled",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: "filled" | "outline";
  target?: string;
  rel?: string;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-[18px] text-[16px] md:px-[22px] md:text-[17px] transition-colors ${
        variant === "filled"
          ? "bg-action text-white hover:bg-[#0077ed]"
          : "border border-action text-action hover:bg-action hover:text-white dark:border-link dark:text-link dark:hover:border-action dark:hover:text-white"
      }`}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[17px] font-semibold tracking-[-0.01em] md:text-[21px] ${className ?? "text-ink-2"}`}>
      {children}
    </p>
  );
}
