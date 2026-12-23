"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { iconButtonClass } from "@/components/app-shell";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button type="button" aria-label={copied ? "Tersalin" : label} onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})} className={`${iconButtonClass} text-secondary`}>
      {copied ? <Check size={20}/> : <Copy size={20}/>}
    </button>
  );
}
