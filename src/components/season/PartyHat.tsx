/** New Year party hat on the header roundel. The parent needs `relative`. */
export default function PartyHat() {
  return (
    <svg className="season-only xmas-hat" viewBox="0 0 32 24" width="26" height="20" aria-hidden="true">
      <path d="M6 21 16 4l10 17Z" fill="var(--xmas-gold)" stroke="var(--ks-ink)" strokeWidth="1" strokeLinejoin="round" />
      <path d="m11.3 12 9.4 0M8.6 16.6l14.8 0" stroke="var(--ny-midnight)" strokeWidth="2.2" />
      <circle cx="16" cy="3.5" r="3" fill="var(--ny-midnight)" />
    </svg>
  );
}
