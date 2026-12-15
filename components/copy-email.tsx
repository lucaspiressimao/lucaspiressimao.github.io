"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Label morphs between "Copy" and "Copied" with a short blur crossfade,
 * so the swap reads as one object changing state instead of two texts.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const label = (visible: boolean) =>
    `col-start-1 row-start-1 transition-[opacity,filter,transform] duration-200 ease-out ${
      visible ? "opacity-100 blur-0" : "opacity-0 blur-[3px] scale-95"
    }`;

  return (
    <button type="button" onClick={copy} className="btn-ghost" aria-live="polite">
      <span className="grid">
        <span className={label(!copied)} aria-hidden={copied}>
          Copy email
        </span>
        <span className={`${label(copied)} text-signal`} aria-hidden={!copied}>
          Copied
        </span>
      </span>
    </button>
  );
}
