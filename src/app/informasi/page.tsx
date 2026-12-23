import Image from "next/image";
import { AppShell } from "@/components/app-shell";
import { cardClass } from "@/components/report-card";
import { news } from "@/lib/news";

export default function InformationPage() {
  return (
    <AppShell title="Informasi Kamtibmas" back="/">
      <ul className="space-y-3">
        {news.map(({ id, title, date, body, image }) => (
          <li key={id} id={id} className={`scroll-mt-32 target:border-secondary ${cardClass}`}>
            <article>
              <div className="flex gap-3.5">
                {image && <Image src={image} alt="" width={222} height={183} className="h-20 w-24 shrink-0 rounded-lg object-cover"/>}
                <div><h2 className="leading-6 font-bold">{title}</h2><p className="mt-1 text-sm text-muted">{date}</p></div>
              </div>
              <p className="mt-3 leading-7">{body}</p>
            </article>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
