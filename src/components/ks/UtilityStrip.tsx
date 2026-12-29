import NewYearLine from "@/components/season/NewYearLine";
import XmasCountdown from "@/components/season/XmasCountdown";
import { SITE_CONFIG } from "@/lib/constants";
import { activeSeason } from "@/lib/season";

export default function UtilityStrip() {
  const season = activeSeason();

  return (
    <div className="ks-strip bg-ks-band dark:border-b dark:border-ks-line font-ks-mono text-ks-label tracking-[0.04em] text-ks-on-band">
      <div className="ks-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span className="season-off">DTF PRINTING · TALLAWONG NSW 2762 · FROM 2 SHIRTS</span>
        {season && (
          <span className="season-only uppercase">
            {season === "xmas" ? <XmasCountdown /> : <NewYearLine />}
          </span>
        )}
        <a
          href={SITE_CONFIG.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-6 items-center text-ks-on-band no-underline hover:underline"
        >
          WHATSAPP 0410 369 036 →
        </a>
      </div>
    </div>
  );
}
