// x position, size (px), fall time (s), start offset (s), sideways drift (px)
const FLAKES = [
  [4, 5, 19, -3, 30],
  [11, 7, 24, -14, -24],
  [19, 4, 17, -8, 18],
  [27, 6, 22, -19, -30],
  [35, 5, 26, -6, 26],
  [43, 8, 21, -11, -18],
  [52, 4, 18, -2, 22],
  [60, 6, 25, -16, -28],
  [68, 5, 20, -9, 34],
  [75, 7, 23, -21, -20],
  [82, 4, 16, -5, 16],
  [89, 6, 27, -13, -32],
  [95, 5, 21, -17, 24],
  [48, 5, 29, -24, -14],
  [8, 6, 23, -22, -20],
  [23, 5, 28, -12, 28],
  [39, 7, 20, -17, -26],
  [56, 5, 24, -7, 20],
  [72, 6, 18, -13, -16],
  [92, 4, 22, -1, 18],
] as const;

/** Twenty flakes (or confetti strips for New Year), transform-only so they stay on the compositor. Never takes clicks. */
export default function Snow({ variant = "snow" }: { variant?: "snow" | "confetti" }) {
  const confetti = variant === "confetti";

  return (
    <div className={`season-only xmas-snow${confetti ? " ny-confetti" : ""}`} aria-hidden="true">
      {FLAKES.map(([x, size, fall, offset, drift]) => (
        <svg
          key={x}
          viewBox="0 0 24 24"
          style={
            {
              "--x": `${x}%`,
              "--s": `${size * 2 + 2}px`,
              "--d": `${fall}s`,
              "--o": `${offset}s`,
              "--drift": `${drift}px`,
            } as React.CSSProperties
          }
        >
          {confetti ? (
            <rect x="8" y="2" width="8" height="20" />
          ) : (
            <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9.5 4 12 6.5 14.5 4M9.5 20l2.5-2.5 2.5 2.5" />
          )}
        </svg>
      ))}
    </div>
  );
}
