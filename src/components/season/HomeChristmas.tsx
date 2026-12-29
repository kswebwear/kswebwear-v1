import { MessageCircle } from "lucide-react";
import Button from "@/components/ks/Button";
import XmasCountdown from "./XmasCountdown";
import { XMAS_IDEAS, xmasWaLink } from "@/lib/season";

export default function HomeChristmas() {
  return (
    <section id="christmas" className="season-only bg-[var(--xmas-pine)] text-ks-on-band">
      <div className="ks-container ks-section-y flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex max-w-[36em] flex-col gap-3">
            <p className="ks-label text-[var(--xmas-gold)]">Christmas 2026</p>
            <h2 className="ks-display text-ks-h2 leading-none tracking-[-0.02em]">Gifts they&rsquo;ll actually wear.</h2>
          </div>
          <p className="max-w-[26em] text-base leading-normal text-ks-on-dark">
            Printed in Tallawong, ready in 2–4 business days. Pick an idea below and it opens WhatsApp with the
            details filled in.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {XMAS_IDEAS.map((item) => (
            <li key={item.title} className="flex">
              <a
                href={xmasWaLink(item.idea)}
                target="_blank"
                rel="noopener noreferrer"
                className="xmas-tag group flex flex-1 flex-col gap-3 bg-ks-paper px-6 pb-6 pt-5 text-ks-ink no-underline focus-visible:outline-offset-[-8px]"
              >
                <span className="xmas-tag-hole" aria-hidden="true" />
                <span className="ks-label border-b border-dashed border-ks-line-strong pb-3 text-ks-muted">
                  To: {item.to}
                </span>
                <h3 className="ks-title text-ks-h3 leading-[1.15]">{item.title}</h3>
                <p className="text-base leading-[1.55] text-ks-body">{item.body}</p>
                <span className="mt-auto pt-2 font-bold text-ks-accent-text group-hover:text-ks-ink">Get a quote →</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-[var(--xmas-pine-line)] pt-6">
          <p className="ks-label text-[13px] text-ks-on-band">
            <XmasCountdown />
          </p>
          <Button href={xmasWaLink("not sure yet, need ideas")} size="lg" icon={<MessageCircle size={20} aria-hidden="true" />}>
            Order for Christmas
          </Button>
        </div>
      </div>
    </section>
  );
}
