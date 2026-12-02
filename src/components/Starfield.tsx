import styles from "./Starfield.module.css";

// Deterministic PRNG so server and client render identical stars.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(42);
const stars = Array.from({ length: 70 }, () => ({
  top: rand() * 100,
  left: rand() * 100,
  size: rand() < 0.15 ? 2.5 : 1.5,
  opacity: 0.25 + rand() * 0.6,
  delay: rand() * 6,
}));

export default function Starfield() {
  return (
    <div className={styles.field} aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className={styles.star}
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
