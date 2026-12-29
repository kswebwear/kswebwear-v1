"use client";

const toggle = () => {
  const root = document.documentElement;
  const off = root.dataset.snow !== "off";
  if (off) root.dataset.snow = "off";
  else delete root.dataset.snow;
  try {
    localStorage.setItem("ks-snow", off ? "off" : "on");
  } catch {
    // Private mode: the choice just won't survive a reload.
  }
};

export default function SnowToggle({ label = "Snow" }: { label?: string }) {
  return (
    <button type="button" onClick={toggle} className="season-only xmas-snow-toggle -my-[13px] py-[13px] underline underline-offset-4 hover:text-ks-on-band">
      <span className="uppercase">{label}: on</span>
      <span className="uppercase">{label}: off</span>
    </button>
  );
}
