import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { start } from "@/app/actions";
import { Wordmark } from "@/components/app-shell";
import { OnboardingSlides } from "@/components/onboarding-slides";

export default function OnboardingPage() {
  return (
    <main className="on-dark relative mx-auto flex min-h-dvh max-w-md flex-col overflow-hidden bg-primary text-center text-white">
      <div className="absolute inset-x-0 top-0 h-[56dvh]">
        <Image src="/images/onboarding.webp" alt="" fill preload sizes="448px" className="object-cover object-[60%_30%]"/>
        <div className="absolute inset-0 bg-linear-to-b from-primary/60 via-transparent via-30% to-primary"/>
      </div>
      <a href="tel:110" aria-label="Darurat, telepon 110" className="absolute top-[env(safe-area-inset-top)] right-5 z-10 mt-1 flex min-h-11 items-center"><span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-red-700"><Phone size={14} className="fill-current"/>Darurat 110</span></a>
      <div className="relative mt-[max(6rem,min(40dvh,calc(100dvh-28.5rem)))] flex flex-1 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <Image src="/images/logo.webp" alt="" width={447} height={482} loading="eager" className="mx-auto w-28"/>
        <h1 className="mt-2 text-[2.5rem] leading-tight"><Wordmark/></h1>
        <p className="text-lg font-medium italic">Polri Bersama Masyarakat</p>
        <div className="my-auto pt-5"><OnboardingSlides/></div>
        <form action={start}><button type="submit" className="flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-white font-bold text-ink transition active:scale-[0.98]">Mulai Sekarang <ArrowRight size={20}/></button></form>
        <p className="mt-3 text-xs leading-5 text-blue-100">Prototype independen. Bukan aplikasi resmi Polri.</p>
      </div>
    </main>
  );
}
