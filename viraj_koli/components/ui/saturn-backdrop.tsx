import Image from "next/image";

const saturnStyles = `
.hero-saturn-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  user-select: none;
}
.hero-saturn-glow {
  position: absolute;
  left: 0;
  top: 47%;
  width: min(55vw, 690px);
  aspect-ratio: 1;
  transform: translate(-53%, -50%);
  background: radial-gradient(ellipse, rgba(119,105,82,.12), rgba(65,90,150,.045) 39%, transparent 69%);
}
.hero-saturn-image {
  position: absolute;
  left: 0;
  top: 47%;
  width: clamp(740px, 80vw, 1320px);
  max-width: none;
  height: auto;
  transform: translate(-51%, -50%) rotate(-28deg);
  mix-blend-mode: screen;
  filter: brightness(.75) saturate(.85);
  mask-image: linear-gradient(90deg, #000 0%, #000 81%, rgba(0,0,0,.45) 94%, transparent 100%);
  opacity: .92;
}
@media (max-width: 1023px) {
  .hero-saturn-image {
    top: 36%;
    width: clamp(550px, 95vw, 950px);
    transform: translate(-53%, -50%) rotate(-28deg);
    opacity: .64;
  }
}
@media (max-width: 639px) {
  .hero-saturn-image {
    top: 22%;
    width: clamp(450px, 125vw, 620px);
    transform: translate(-54%, -50%) rotate(-28deg);
    opacity: .46;
  }
  .hero-saturn-glow { top: 22%; width: 95vw; opacity: .65; }
}
`;

export function SaturnBackdrop() {
  return (
    <div className="hero-saturn-backdrop" aria-hidden="true">
      <style>{saturnStyles}</style>
      <div className="hero-saturn-glow" />
      {/* NASA/JPL/Space Science Institute, Cassini portrait PIA06193. */}
      <Image
        src="/saturn-cassini.jpg"
        alt=""
        width={1600}
        height={818}
        unoptimized
        loading="eager"
        className="hero-saturn-image"
        draggable={false}
      />
    </div>
  );
}
