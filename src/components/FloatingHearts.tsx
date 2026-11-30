import { useMemo } from 'react';
import { HeartIcon, SparkleIcon } from './icons';

interface Floater {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  sparkle: boolean;
}

function makeFloaters(count: number): Floater[] {
  return Array.from({ length: count }, (_, i) => ({
    left: `${(i * 97) % 100}%`,
    size: 10 + ((i * 7) % 16),
    duration: `${14 + ((i * 5) % 12)}s`,
    delay: `${(i * 3.1) % 16}s`,
    drift: `${((i % 2 === 0 ? 1 : -1) * (16 + ((i * 11) % 30)))}px`,
    opacity: 0.35 + ((i * 13) % 40) / 100,
    sparkle: i % 4 === 2,
  }));
}

export default function FloatingHearts({ count = 14 }: { count?: number }) {
  const floaters = useMemo(() => makeFloaters(count), [count]);

  return (
    <div className="floaters" aria-hidden="true">
      {floaters.map((f, i) => (
        <span
          key={i}
          className="float-heart"
          style={
            {
              left: f.left,
              animationDuration: f.duration,
              animationDelay: f.delay,
              '--drift': f.drift,
              '--floater-opacity': f.opacity,
            } as React.CSSProperties
          }
        >
          {f.sparkle ? (
            <SparkleIcon className="" style={{ width: f.size * 0.8, height: f.size * 0.8, color: 'rgba(207, 122, 138, 0.8)' }} />
          ) : (
            <HeartIcon style={{ width: f.size, height: f.size, color: 'rgba(217, 138, 150, 0.75)' }} />
          )}
        </span>
      ))}
    </div>
  );
}
