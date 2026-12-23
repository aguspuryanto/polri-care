"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

const slides = [
  <>Lapor, Pantau,<br/>Dapatkan Solusi</>,
  <>Bukan panggilan darurat.<br/>Bahaya? Telepon 110.</>,
];

export function OnboardingSlides() {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  return (
    <>
      <div ref={track} onScroll={(event) => setCurrent(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
        {slides.map((text, index) => <p key={index} className="w-full shrink-0 snap-center text-xl leading-8 italic">{text}</p>)}
      </div>
      <div className="mt-2 flex justify-center">
        {slides.map((_, index) => (
          <button key={index} type="button" aria-label={`Pesan ${index + 1} dari ${slides.length}`} aria-current={current === index} onClick={() => track.current?.scrollTo({ left: index * track.current.clientWidth, behavior: "smooth" })} className="flex h-11 items-center px-1">
            <span className={cn("h-1 w-8 rounded-full", current === index ? "bg-white" : "bg-white/40")}/>
          </button>
        ))}
      </div>
    </>
  );
}
