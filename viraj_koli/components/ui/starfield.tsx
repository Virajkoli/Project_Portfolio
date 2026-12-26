import type { CSSProperties } from "react";

// Deterministic positions keep server and client markup identical.
function stars(count: number, seed: number, size: number, alpha: number) {
  let state = seed;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  return Array.from({ length: count }, (_, index) => {
    const x = (random() * 100).toFixed(2);
    const y = (random() * 100).toFixed(2);
    const radius = (size * (0.65 + random() * 0.7)).toFixed(2);
    const opacity = (alpha * (0.45 + random() * 0.55)).toFixed(2);
    const color = index % 5 === 0 ? `rgba(148,190,255,${opacity})` : `rgba(224,233,255,${opacity})`;
    return { left: `${x}%`, top: `${y}%`, width: `${Number(radius) * 2}px`, height: `${Number(radius) * 2}px`, backgroundColor: color };
  });
}

const layers = [
  { points: stars(73, 18, 0.55, 0.42), duration: "72s", delay: "-23s", dx: "-1.5%", dy: "-1.2%" },
  { points: stars(39, 73, 0.82, 0.59), duration: "51s", delay: "-8s", dx: "2.0%", dy: "-1.5%" },
  { points: stars(18, 121, 1.15, 0.74), duration: "36s", delay: "-15s", dx: "-2.4%", dy: "2.1%" },
];

const starfieldStyles = `
.portfolio-starfield {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  mask-image: linear-gradient(180deg, #000 0%, #000 74%, transparent 100%);
  background: radial-gradient(ellipse at 48% 28%, rgba(35,64,132,.12), transparent 65%);
}
.portfolio-starfield-layer {
  position: absolute;
  inset: -7%;
  animation: portfolio-star-drift var(--star-duration) ease-in-out var(--star-delay) infinite alternate;
}
.portfolio-starfield-point { position: absolute; display: block; border-radius: 50%; }
.portfolio-starfield-layer:last-child {
  animation: portfolio-star-drift var(--star-duration) ease-in-out var(--star-delay) infinite alternate, portfolio-star-twinkle 7s ease-in-out -3s infinite alternate;
}
@keyframes portfolio-star-drift {
  from { transform: translate3d(0,0,0); }
  to { transform: translate3d(var(--star-dx),var(--star-dy),0); }
}
@keyframes portfolio-star-twinkle {
  from { opacity: .55; }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .portfolio-starfield-layer, .portfolio-starfield-layer:last-child { animation: none; }
}
`;

export function Starfield() {
  return (
    <div className="portfolio-starfield" aria-hidden="true">
      <style>{starfieldStyles}</style>
      {layers.map(({ points, duration, delay, dx, dy }) => (
        <div
          key={duration}
          className="portfolio-starfield-layer"
          style={{ "--star-duration": duration, "--star-delay": delay, "--star-dx": dx, "--star-dy": dy } as CSSProperties}
        >
          {points.map((point, index) => <span key={index} className="portfolio-starfield-point" style={point} />)}
        </div>
      ))}
    </div>
  );
}
