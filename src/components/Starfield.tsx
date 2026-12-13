import { useEffect, useRef, useState } from "react";

interface Star {
  x: string;
  y: string;
  radius: number;
  opacity: number;
  color: string;
}

interface TwinklingStar extends Star {
  duration: number;
  delay: number;
}

interface Sky {
  still: Star[];
  twinkling: TwinklingStar[];
}

const AREA_PER_STAR = 4200;
const AREA_PER_TWINKLING_STAR = 130000;
const TRAIL_SHARE = 0.45;
const TRAIL_WIDTH = 0.22;
const TRAIL_PERIOD = 2600;
const COLORS = ["#ffffff", "#ffffff", "#ffffff", "#cfdcff", "#ffe3c7"];

const spread = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;

function createSky(width: number, height: number): Sky {
  const phase = Math.random() * Math.PI * 2;
  const area = width * height;

  const createStar = (): Star => {
    const y = Math.random();
    const trail =
      0.5 + 0.35 * Math.sin((y * height * Math.PI * 2) / TRAIL_PERIOD + phase);
    const x =
      Math.random() < TRAIL_SHARE
        ? trail + spread() * TRAIL_WIDTH
        : Math.random();
    const magnitude = Math.random() ** 5;

    return {
      x: `${x * 100}%`,
      y: `${y * 100}%`,
      radius: 0.4 + magnitude * 1.1,
      opacity: 0.2 + Math.random() * 0.25 + magnitude * 0.45,
      color: COLORS[Math.floor(Math.random() * COLORS.length)] as string,
    };
  };

  return {
    still: Array.from({ length: Math.round(area / AREA_PER_STAR) }, createStar),
    twinkling: Array.from(
      { length: Math.round(area / AREA_PER_TWINKLING_STAR) },
      () => ({
        ...createStar(),
        radius: 0.8 + Math.random() * 0.6,
        opacity: 0.5 + Math.random() * 0.4,
        duration: 4 + Math.random() * 6,
        delay: -Math.random() * 10,
      }),
    ),
  };
}

export default function Starfield() {
  const ref = useRef<HTMLDivElement>(null);
  const [sky, setSky] = useState<Sky>();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setSky(
        (current) =>
          current ?? createSky(element.clientWidth, element.clientHeight),
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <svg className="absolute inset-0 w-full h-full">
        {sky?.still.map(({ x, y, radius, opacity, color }, i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={radius}
            fill={color}
            opacity={opacity}
          />
        ))}
      </svg>
      {sky?.twinkling.map(
        ({ x, y, radius, opacity, color, duration, delay }, i) => (
          <span key={i} className="absolute" style={{ left: x, top: y, opacity }}>
            <span
              className="twinkle block rounded-full"
              style={{
                width: radius * 2,
                height: radius * 2,
                backgroundColor: color,
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
              }}
            />
          </span>
        ),
      )}
    </div>
  );
}
