"use client";

import { useId, useRef, type ReactNode } from "react";
import paper from "./agreement.module.css";

export function TourExample({ action, title, children }: { action: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  return <>
    <button type="button" className={paper.exampleButton} aria-haspopup="dialog" aria-controls={id} onClick={() => ref.current?.showModal()}>
      {action} <span aria-hidden="true">↗</span>
    </button>
    <dialog ref={ref} id={id} aria-labelledby={id + "-title"} className={paper.exampleDialog}>
      <header>
        <h4 id={id + "-title"}>{title}</h4>
        <form method="dialog"><button type="submit">Close</button></form>
      </header>
      <div className={paper.exampleBody}>{children}</div>
    </dialog>
  </>;
}
