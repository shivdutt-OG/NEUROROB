import React, { useMemo } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// DottedBackground
//
// A site-wide decorative background of small glowing dots that drift slowly.
// Designed to NOT affect smooth scroll:
//   - All animation is pure CSS `transform: translate3d(...)`.
//   - Each dot lives on its own GPU layer (will-change: transform).
//   - The wrapper is `position: fixed` so the page's scroll height is
//     unaffected.
//   - There is no JS frame loop, no IntersectionObserver, no scroll listener.
//   - Glow is part of each dot's own `box-shadow` — no `filter: blur()`
//     on a large parent (which would force per-frame re-blurs).
//   - `pointer-events: none` so it never blocks clicks.
//   - `aria-hidden` so screen readers and keyboard focus skip it.
//   - The global `prefers-reduced-motion` rule in index.css already
//     shortens these animations to ~0ms for users who request less motion.
// ─────────────────────────────────────────────────────────────────────────────

const DOT_COUNT = 50;
const COLORS = ['#FF7A00', '#FF9500', '#00D9FF'];

// A few named keyframe variants. Each is a different 2D drift path, so
// the dots don't all move in lockstep. Reusing keyframes keeps the
// generated <style> block tiny.
const KEYFRAMES = [
  // Variant 0: drift up-right
  'from { transform: translate3d(0, 0, 0); } to { transform: translate3d(28px, -22px, 0); }',
  // Variant 1: drift down-left
  'from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-26px, 24px, 0); }',
  // Variant 2: drift horizontal
  'from { transform: translate3d(0, 0, 0); } to { transform: translate3d(34px, 12px, 0); }',
  // Variant 3: drift vertical
  'from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-18px, -30px, 0); }',
];

// Cheap deterministic-ish random. Called once per dot at mount, then never.
const rand = (min, max) => Math.random() * (max - min) + min;

const buildDots = () =>
  Array.from({ length: DOT_COUNT }, (_, i) => {
    const size = rand(1.5, 3.5);
    const color = COLORS[i % COLORS.length];
    return {
      id: i,
      size,
      // 0–100% of viewport
      left: rand(0, 100),
      top: rand(0, 100),
      // 18–40s loop, randomized
      duration: rand(18, 40),
      // Negative delay so dots start at different points in their loop
      delay: -rand(0, 30),
      variant: i % KEYFRAMES.length,
      // Each dot's glow halo scales with its size, so bigger dots look
      // brighter and small dots stay subtle. 6× the size feels "glowy"
      // enough to read against the dark body background.
      halo: Math.round(size * 6),
      color,
    };
  });

const DottedBackground = () => {
  // Generate once. The array is stable for the component's lifetime.
  const dots = useMemo(() => buildDots(), []);

  // Build the @keyframes block. Each variant gets one @keyframes rule.
  // We assign dots to variants via a class name (dot-0, dot-1, ...).
  const styleBlock = useMemo(
    () => (
      <style>{`
        .nr-dot {
          position: absolute;
          border-radius: 9999px;
          will-change: transform;
          animation-iteration-count: infinite;
          animation-direction: alternate;
          animation-timing-function: ease-in-out;
        }
        .nr-dot-0 { animation-name: nrDrift0; }
        .nr-dot-1 { animation-name: nrDrift1; }
        .nr-dot-2 { animation-name: nrDrift2; }
        .nr-dot-3 { animation-name: nrDrift3; }
        @keyframes nrDrift0 { ${KEYFRAMES[0]} }
        @keyframes nrDrift1 { ${KEYFRAMES[1]} }
        @keyframes nrDrift2 { ${KEYFRAMES[2]} }
        @keyframes nrDrift3 { ${KEYFRAMES[3]} }
      `}</style>
    ),
    []
  );

  return (
    <>
      {styleBlock}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        {dots.map((d) => (
          <span
            key={d.id}
            className={`nr-dot nr-dot-${d.variant}`}
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              background: d.color,
              boxShadow: `0 0 ${d.halo}px ${d.color}`,
              opacity: 0.7,
              animationDuration: `${d.duration}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default DottedBackground;
