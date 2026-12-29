import { MessageCircle } from "lucide-react";
import Button from "@/components/ks/Button";
import NewYearLine from "./NewYearLine";
import { NEWYEAR, NEWYEAR_IDEAS, newYearWaLink } from "@/lib/season";

export default function HomeNewYear() {
  return (
    <section id="new-year" className="season-only bg-[var(--ny-midnight)] text-ks-paper">
      <div className="ks-container ks-section-y flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex max-w-[36em] flex-col gap-3">
            <p className="ks-label text-[var(--xmas-gold)]">New Year {NEWYEAR.year}</p>
            <h2 className="ks-display text-ks-h2 leading-none tracking-[-0.02em]">Start {NEWYEAR.year} in print.</h2>
          </div>
          <p className="max-w-[26em] text-base leading-normal text-ks-on-dark">
            Printed in Tallawong, ready in 2–4 business days. Pick an idea below and it opens WhatsApp with the
            details filled in.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {NEWYEAR_IDEAS.map((item) => (
            <li key={item.title} className="flex">
              <a
                href={newYearWaLink(item.idea)}
                target="_blank"
                rel="noopener noreferrer"
                className="xmas-tag ny-card group flex flex-1 flex-col gap-3 bg-ks-paper px-6 pb-6 pt-5 text-ks-ink no-underline focus-visible:outline-offset-[-8px]"
              >
                <span className="xmas-tag-hole" aria-hidden="true" />
                <span className="ks-label border-b border-dashed border-ks-line-strong pb-3 text-ks-muted">
                  For: {item.to}
                </span>
                <h3 className="ks-title text-ks-h3 leading-[1.15]">{item.title}</h3>
                <p className="text-base leading-[1.55] text-ks-body">{item.body}</p>
                <span className="mt-auto pt-2 font-bold text-ks-accent group-hover:text-ks-ink">Get a quote →</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-[var(--ny-midnight-line)] pt-6">
          <p className="ks-label text-[13px] text-ks-paper">
            <NewYearLine />
          </p>
          <Button href={newYearWaLink("not sure yet, need ideas")} size="lg" icon={<MessageCircle size={20} aria-hidden="true" />}>
            Order for {NEWYEAR.year}
          </Button>
        </div>
      </div>
    </section>
  );
}
