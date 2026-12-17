/** Sits on the header roundel. The parent needs `relative`. */
export default function SantaHat() {
  return (
    <svg className="season-only xmas-hat" viewBox="0 0 32 24" width="26" height="20" aria-hidden="true">
      <path d="M5 16C6 7 13 2 20 4c5 1.5 8 6 8 10-3-4-7-5-10 2Z" fill="var(--ks-accent)" />
      <rect x="2.5" y="14.5" width="17" height="6.5" rx="3.25" fill="#fff" stroke="var(--ks-line-strong)" />
      <circle cx="28" cy="15" r="3" fill="#fff" stroke="var(--ks-line-strong)" />
    </svg>
  );
}
