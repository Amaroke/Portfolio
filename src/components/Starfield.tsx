interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  color: string;
  twinkle?: { duration: number; delay: number };
}

const AREA_PER_STAR = 4200;
const BAND_SHARE = 0.45;
const BAND_WIDTH = 0.1;
const TWINKLE_SHARE = 0.08;
const COLORS = ["#ffffff", "#ffffff", "#ffffff", "#cfdcff", "#ffe3c7"];

const spread = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;

function createStars(): Star[] {
  const count = Math.round(
    (window.innerWidth * window.innerHeight) / AREA_PER_STAR,
  );
  const bandStart = 0.1 + Math.random() * 0.8;
  const bandEnd = 1 - bandStart;

  return Array.from({ length: count }, () => {
    const x = Math.random();
    const inBand = Math.random() < BAND_SHARE;
    const bandY = bandStart + (bandEnd - bandStart) * x;
    const y = inBand ? bandY + spread() * BAND_WIDTH * 2 : Math.random();
    const magnitude = Math.random() ** 5;

    return {
      x: x * 100,
      y: y * 100,
      radius: 0.4 + magnitude * 1.1,
      opacity: 0.2 + Math.random() * 0.25 + magnitude * 0.45,
      color: COLORS[Math.floor(Math.random() * COLORS.length)] as string,
      twinkle:
        Math.random() < TWINKLE_SHARE
          ? { duration: 4 + Math.random() * 6, delay: -Math.random() * 10 }
          : undefined,
    };
  });
}

const stars = createStars();

export default function Starfield() {
  return (
    <svg
      className="fixed inset-x-0 top-0 w-full h-lvh pointer-events-none"
      aria-hidden="true"
    >
      {stars.map(({ x, y, radius, opacity, color, twinkle }, i) => (
        <g key={i} opacity={opacity}>
          <circle
            cx={`${x}%`}
            cy={`${y}%`}
            r={radius}
            fill={color}
            className={twinkle && "twinkle"}
            style={
              twinkle && {
                animationDuration: `${twinkle.duration}s`,
                animationDelay: `${twinkle.delay}s`,
              }
            }
          />
        </g>
      ))}
    </svg>
  );
}
