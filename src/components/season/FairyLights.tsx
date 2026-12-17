const BULBS = 40;

/** String of lights hanging off the header's bottom edge. Pure CSS, see season.css. */
export default function FairyLights() {
  return (
    <div className="season-only xmas-lights" aria-hidden="true">
      <div>
        {Array.from({ length: BULBS }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  );
}
