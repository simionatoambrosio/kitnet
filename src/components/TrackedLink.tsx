"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes } from "react";

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: string;
  eventData?: Record<string, string | number | boolean>;
}

export function TrackedLink({
  eventName,
  eventData,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        try {
          track(eventName, eventData);
        } catch {
          // Ignore analytics errors in non-browser/blocked environments
        }
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
