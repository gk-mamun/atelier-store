"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

/**
 * A button that opens a modal panel: a bottom sheet, or a drawer from md.
 * Following a link or submitting a form inside it closes it.
 */
export function Panel({
  trigger,
  title,
  children,
}: {
  trigger: ReactNode;
  title: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const target = event.target as Element;
    // The dialog has no padding, so a click on it directly is on the backdrop.
    if (target === event.currentTarget || target.closest("a")) close();
  }

  return (
    <>
      <button
        type="button"
        className="type-label -mr-3 min-h-11 px-3"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {trigger}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="tone-default panel p-0 text-left backdrop:scrim"
        onClick={handleClick}
        onSubmit={close}
      >
        <div className="p-6 md:p-20">
          <div className="flex justify-end">
            <button type="button" className="type-label -mr-3 min-h-11 px-3" onClick={close}>
              Close
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
