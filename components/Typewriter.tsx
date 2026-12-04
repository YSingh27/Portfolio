// ─────────────────────────────────────────────────────────────
//  Typing effect done in CSS, not JS.
//
//  The text is rendered server-side in full, so crawlers, no-JS
//  visitors and screen readers get the real string — the old JS
//  version started from "" and left an empty <h3> in the HTML.
//
//  Animating width in `ch` steps over a monospace font reveals
//  it one character at a time, and the existing
//  prefers-reduced-motion rule in globals.css disables it for
//  free, leaving the full text in place.
// ─────────────────────────────────────────────────────────────

export default function Typewriter({
  text,
  speed = 70,
}: {
  text: string;
  speed?: number;
}) {
  const chars = [...text].length;

  return (
    <span className="typeline">
      <span
        className="typeline-text"
        style={{
          width: `${chars}ch`,
          // Concrete values, not CSS vars: steps() does not reliably
          // accept var() substitution across browsers.
          animationDuration: `${((chars * speed) / 1000).toFixed(2)}s`,
          animationTimingFunction: `steps(${chars})`,
        }}
      >
        {text}
      </span>
      <span className="cursor" aria-hidden>
        _
      </span>
    </span>
  );
}
