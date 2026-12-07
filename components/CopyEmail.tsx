"use client";

import { useState } from "react";

/**
 * Copies the address instead of opening a mail client, which many readers on
 * a work laptop do not have set up. Without clipboard access it falls back to
 * the mailto link, so the button always does something.
 */
export default function CopyEmail({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <a
      href={`mailto:${email}`}
      className={className}
      onClick={(e) => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        navigator.clipboard.writeText(email).then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          },
          () => (window.location.href = `mailto:${email}`)
        );
      }}
    >
      <span aria-live="polite">{copied ? "Copied" : email}</span>
    </a>
  );
}
