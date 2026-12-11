"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef } from "react";

/**
 * Project popup. Native modal <dialog>: focus stays inside, Esc and the backdrop close it.
 * Closing goes back in history, so the URL returns to the page underneath.
 */
export function ProjectModal({ title, closeLabel, children }: { title: string; closeLabel: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const titleId = useId();

  // Set while the router hides this popup (another one opened on top): closing then is not "Back".
  const hiding = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (!dialog?.open) return;
      hiding.current = true;
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="v2-projectModal"
      aria-labelledby={titleId}
      onClose={() => {
        // The close event arrives a task later, so the flag is cleared here.
        if (hiding.current) hiding.current = false;
        else router.back();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="v2-projectModalInner">
        <button type="button" className="v2-iconBtn v2-projectModalClose" aria-label={closeLabel} onClick={() => ref.current?.close()}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <h2 id={titleId} className="pr-12 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
