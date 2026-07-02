"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Door = { name: string; tag: string; image: string; alt: string; tall?: boolean };

export function DoorRail({ doors }: { doors: Door[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: 0 });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setProgress(max > 0 ? rail.scrollLeft / max : 0);
    };
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    const rail = railRef.current!;
    drag.current = { down: true, startX: e.clientX, startScroll: rail.scrollLeft, moved: 0 };
    rail.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current.down) return;
    const rail = railRef.current!;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.abs(dx);
    rail.scrollLeft = drag.current.startScroll - dx;
  }
  function onPointerUp(e: React.PointerEvent) {
    drag.current.down = false;
    railRef.current?.releasePointerCapture(e.pointerId);
  }

  return (
    <>
      <div
        ref={railRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="flex cursor-grab select-none gap-6 overflow-x-auto px-[clamp(20px,5vw,56px)] pb-4 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {doors.map((d) => (
          <article key={`${d.name}-${d.tag}`} className="w-[min(72vw,340px)] shrink-0">
            <div className={`relative overflow-hidden rounded-2xl ${d.tall ? "aspect-[3/4.6]" : "aspect-[3/4]"}`}>
              <Image src={d.image} alt={d.alt} fill sizes="(max-width: 768px) 72vw, 340px" className="object-cover transition-transform duration-700 ease-(--ease-soft) hover:scale-105" draggable={false} />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-lg">{d.name}</span>
              <span className="text-sm text-cream-dim">{d.tag}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="mx-[clamp(20px,5vw,56px)] mt-6 h-px max-w-[220px] bg-line">
        <span
          className="block h-px w-[18%] bg-brass transition-transform duration-150"
          style={{ transform: `translateX(${progress * (100 / 0.18 - 100)}%)` }}
        />
      </div>
    </>
  );
}
