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

export default function SnowToggle() {
  return (
    <button type="button" onClick={toggle} className="season-only xmas-snow-toggle -my-[13px] py-[13px] underline underline-offset-4 hover:text-ks-paper">
      <span className="uppercase">Snow: on</span>
      <span className="uppercase">Snow: off</span>
    </button>
  );
}
