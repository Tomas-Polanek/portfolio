"use client";

import { useState } from "react";

/** The e-mail address as a button: click copies it, the label confirms for two seconds. */
export function CopyEmail({ email, copiedLabel }: { email: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard permission: fall back to the mail client.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" onClick={copy} className="v2-email" aria-live="polite">
      {copied ? copiedLabel : email}
    </button>
  );
}
