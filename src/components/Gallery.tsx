"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "@/data/clinic";
import { PhotoSlot } from "./ui";

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const n = gallery.length;
  const step = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <>
      <ul className="gallery">
        {gallery.map((p, k) => (
          <li key={p.label}>
            <button className="gallery__item" onClick={() => { setI(k); dialog.current?.showModal(); }} aria-label={`Open ${p.alt}`}>
              <PhotoSlot photo={p} sizes="(min-width: 60rem) 40vw, 100vw" />
            </button>
          </li>
        ))}
      </ul>

      {/* Native <dialog>: focus trap, Escape and the backdrop come from the browser. */}
      <dialog ref={dialog} className="lightbox" aria-label="Clinic photographs"
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <PhotoSlot photo={gallery[i]} className="lightbox__photo" sizes="90vw" />
        <div className="lightbox__bar">
          <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous photograph"><ChevronLeft aria-hidden="true" /></button>
          <p aria-live="polite">{gallery[i].alt}, {i + 1} of {n}</p>
          <button className="icon-btn" onClick={() => step(1)} aria-label="Next photograph"><ChevronRight aria-hidden="true" /></button>
          <button className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Close" autoFocus><X aria-hidden="true" /></button>
        </div>
      </dialog>
    </>
  );
}
