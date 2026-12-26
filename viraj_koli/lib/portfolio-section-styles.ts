export const skillsStyles = `
/* Skills showcase: color-coded categories, readable tiles and subtle hover motion. */
.skill-showcase-card {
  transition: border-color 240ms ease, box-shadow 240ms ease;
  scroll-margin-top: 88px;
}
.skill-showcase-card:hover, .skill-showcase-card:target {
  border-color: color-mix(in srgb, var(--skill-accent) 36%, #27272a);
  box-shadow: 0 10px 35px color-mix(in srgb, var(--skill-accent) 7%, transparent);
}
.skill-card-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at 12% 0%, color-mix(in srgb, var(--skill-accent) 9%, transparent), transparent 62%);
}
.skill-showcase-primary .skill-card-glow {
  background: radial-gradient(ellipse at 12% 0%, color-mix(in srgb, var(--skill-accent) 14%, transparent), transparent 68%);
}
.skill-showcase-primary::before {
  content: "";
  position: absolute;
  inset: 0 12% auto;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--skill-accent), transparent);
  opacity: .75;
  pointer-events: none;
}
.skill-category-icon {
  color: var(--skill-accent);
  border: 1px solid color-mix(in srgb, var(--skill-accent) 26%, transparent);
  background: color-mix(in srgb, var(--skill-accent) 10%, #09090b);
}
.skill-unit {
  transition: background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
}
.skill-unit:hover {
  border-color: color-mix(in srgb, var(--skill-accent) 47%, #27272a);
  background-color: color-mix(in srgb, var(--skill-accent) 8%, #09090b);
  transform: translateY(-2px);
}
.skill-constellation-panel {
  background: radial-gradient(ellipse at 50% 2%, rgba(86,76,163,.10), transparent 65%), #09090c;
}
.skill-constellation-map {
  position: relative;
  isolation: isolate;
  height: 180px;
  background-image: radial-gradient(1px 1px at 17% 29%, #7887aa 85%, transparent), radial-gradient(1px 1px at 73% 36%, #687a9a 85%, transparent), radial-gradient(1px 1px at 51% 77%, #687a9a 85%, transparent);
  background-size: 137px 113px, 211px 191px, 283px 151px;
}
.skill-constellation-edge {
  position: absolute;
  inset: 0;
  pointer-events: none;
  clip-path: var(--edge-path);
  background: linear-gradient(105deg, var(--edge-from), var(--edge-to));
  opacity: .42;
  animation: constellation-edge-pulse 5.5s ease-in-out var(--edge-delay) infinite alternate;
}
.skill-constellation-node {
  position: absolute;
  z-index: 1;
  left: var(--node-x);
  top: calc(var(--node-y) - 11px);
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-width: 0;
  max-width: 46%;
  outline-offset: 4px;
  border-radius: 7px;
}
.skill-constellation-star {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #0a0a0e;
  border: 1px solid color-mix(in srgb,var(--node-color) 45%,transparent);
  box-shadow: 0 0 13px color-mix(in srgb,var(--node-color) 23%,transparent);
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.skill-constellation-star > span {
  display: block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--node-color);
  box-shadow: 0 0 8px var(--node-color);
}
.skill-constellation-core .skill-constellation-star {
  animation: constellation-star-pulse 4s ease-in-out var(--node-delay) infinite alternate;
  border-color: var(--node-color);
}
.skill-constellation-core .skill-constellation-star > span { width: 9px; height: 9px; }
.skill-constellation-label {
  margin-top: 5px;
  padding: 3px 8px;
  border: 1px solid #27272a;
  border-radius: 6px;
  font-size: 12px;
  line-height: 1.35;
  font-weight: 500;
  color: #d4d4d8;
  background: #09090c;
  transition: border-color 180ms ease, color 180ms ease;
}
.skill-constellation-core .skill-constellation-label { color: var(--node-color); font-weight: 600; }
.skill-constellation-node:hover .skill-constellation-star,
.skill-constellation-node:focus-visible .skill-constellation-star {
  transform: scale(1.18);
  box-shadow: 0 0 20px color-mix(in srgb,var(--node-color) 65%,transparent);
}
.skill-constellation-node:hover .skill-constellation-label,
.skill-constellation-node:focus-visible .skill-constellation-label { border-color: var(--node-color); color: #fff; }
.skill-constellation-node:focus-visible { outline: 2px solid var(--node-color); }
@keyframes constellation-edge-pulse { from { opacity: .25; } to { opacity: .65; } }
@keyframes constellation-star-pulse {
  from { box-shadow: 0 0 8px color-mix(in srgb,var(--node-color) 28%,transparent); }
  to { box-shadow: 0 0 18px color-mix(in srgb,var(--node-color) 52%,transparent); }
}
@media(max-width:639px) {
  .skill-constellation-map { height: 265px; }
  .skill-constellation-edge { clip-path: var(--edge-mobile-path); }
  .skill-constellation-node { left: var(--node-mobile-x); top: calc(var(--node-mobile-y) - 11px); }
  .skill-constellation-label { font-size: 11px; padding-inline: 6px; }
}
@media (prefers-reduced-motion: reduce) {
  .skill-unit, .skill-showcase-card { transition: none; }
  .skill-unit:hover { transform: none; }
  .skill-constellation-edge, .skill-constellation-core .skill-constellation-star { animation: none; }
  .skill-constellation-star, .skill-constellation-label { transition: none; }
  .skill-constellation-node:hover .skill-constellation-star { transform: none; }
}
`;

export const trajectoryStyles = `
.career-trajectory {
  background: radial-gradient(ellipse at 10% 100%, rgba(37,99,235,.12), transparent 68%), #101012;
}
.career-trajectory-list { position: relative; isolation: isolate; }
.career-trajectory-step { position: relative; padding: 0 0 22px 66px; min-height: 94px; }
.career-trajectory-step:last-child { padding-bottom: 0; min-height: 0; }
.career-trajectory-marker {
  position: absolute;
  z-index: 1;
  left: 6px;
  top: 2px;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid #52525b;
  color: #a1a1aa;
  background: #101014;
}
.career-trajectory-step:nth-child(2) .career-trajectory-marker { left: 24px; border-color: #64678b; color: #a5b4fc; }
.career-trajectory-step:not(:last-child)::before {
  content: "";
  position: absolute;
  left: 21px;
  width: 24px;
  top: 19px;
  bottom: -19px;
  background: linear-gradient(180deg, #52525b, #818cf8);
  clip-path: polygon(5% 0, 12% 0, 88% 100%, 81% 100%);
  opacity: .8;
}
.career-trajectory-step:nth-child(2)::before {
  background: linear-gradient(180deg, #818cf8, #38bdf8);
  clip-path: polygon(81% 0, 88% 0, 12% 100%, 5% 100%);
}
.career-trajectory-current .career-trajectory-marker {
  color: #7dd3fc;
  border-color: #38bdf8;
  background: #0b1725;
  box-shadow: 0 0 16px rgba(56,189,248,.30);
}
.career-trajectory-current .career-trajectory-marker::after {
  content: "";
  position: absolute;
  inset: -5px;
  border: 1px dashed rgba(96,165,250,.65);
  border-radius: 50%;
  animation: career-orbit 18s linear infinite;
  pointer-events: none;
}
@keyframes career-orbit { to { transform: rotate(360deg); } }
@media(prefers-reduced-motion: reduce) { .career-trajectory-current .career-trajectory-marker::after { animation: none; } }
`;

export const footerStyles = `
/* Footer wordmark and the cropped planetary horizon. */
.space-footer-scene {
  isolation: isolate;
  height: clamp(235px, 45vw, 570px);
  background: linear-gradient(180deg, #000, #030407 20%);
}
.space-footer-stars {
  position: absolute;
  inset: 0;
  opacity: .66;
  pointer-events: none;
  background-image:
    radial-gradient(1px 1px at 10% 22%, #c8d8ff 99%, transparent),
    radial-gradient(1px 1px at 72% 31%, #e9edff 99%, transparent),
    radial-gradient(1px 1px at 90% 14%, #b4c7f8 99%, transparent),
    radial-gradient(1px 1px at 40% 63%, #acb9df 99%, transparent),
    radial-gradient(1.5px 1.5px at 81% 65%, #b1c8ff 80%, transparent),
    radial-gradient(1px 1px at 29% 82%, #9eb2e3 99%, transparent);
  background-size: 227px 191px, 307px 241px, 359px 211px, 283px 353px, 487px 279px, 337px 317px;
  mask-image: linear-gradient(to bottom, black 20%, transparent 94%);
}
.space-footer-wordmark {
  display: block;
  width: max-content;
  max-width: 100%;
  margin: 0 auto;
  font-size: clamp(3.25rem, 14.8vw, 12rem);
  font-weight: 800;
  line-height: .95;
  letter-spacing: -.075em;
  white-space: nowrap;
  color: #f4f4f5;
  background: linear-gradient(180deg, #fff 12%, #c4ccde 96%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 4px 26px rgba(115, 145, 220, .12));
}
.space-footer-planet {
  position: absolute;
  top: clamp(82px, 13.6vw, 175px);
  left: 50%;
  width: min(94vw, 930px);
  aspect-ratio: 1;
  transform: translateX(-50%);
  border-radius: 50%;
  background: #050817;
  border: 1px solid rgba(133, 190, 255, .7);
  box-shadow: 0 -3px 10px rgba(127, 196, 255, .45), 0 -13px 45px rgba(55, 110, 255, .26), 0 -30px 95px rgba(94, 82, 255, .16);
}
.space-footer-planet-image {
  position: absolute;
  inset: -6.4%;
  filter: brightness(.7) saturate(.75);
}
.space-footer-planet-shade {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 48% 0%, rgba(129, 178, 255, .1), transparent 40%), linear-gradient(180deg, transparent 5%, rgba(2, 3, 11, .12) 19%, rgba(2, 3, 11, .78) 45%, #030407 65%);
}
.space-footer-planet::after {
  content: "";
  position: absolute;
  inset: -1px;
  pointer-events: none;
  border-radius: 50%;
  box-shadow: inset 0 3px 13px rgba(149, 206, 255, .45);
}
`;
