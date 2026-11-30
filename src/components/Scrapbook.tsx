import { useEffect, useMemo, useRef, useState } from 'react';
import { copy, photos } from '../content';
import { CameraIcon, HeartIcon } from './icons';

/* ========================================================================
   THE FIVE PHOTOGRAPHS
   To add your photos:
   1. Drop your five images into the "public/photos/" folder.
   2. Name them photo1.jpg, photo2.jpg, photo3.jpg, photo4.jpg, photo5.jpg.
   That is all — the frames below pick them up automatically and keep
   their size, rotation, position and scrapbook styling untouched.
   Until a photo file exists, the frame shows the placeholder below.
   ======================================================================== */

interface TapHeart {
  id: number;
  x: number;
  y: number;
  tx: number;
  tr: number;
  size: number;
}

/* ---------------------------------------------------------------------- */

function Placeholder({ label }: { label: string }) {
  return (
    <div className="photo-placeholder">
      <CameraIcon className="" />
      <span>{label}</span>
    </div>
  );
}

interface ScrapbookProps {
  onMore: () => void;
  onBack: () => void;
}

function Polaroid({
  index,
  caption,
  onCaptionChange,
  onTap,
  tapped,
  anchorRef,
}: {
  index: number;
  caption: string;
  onCaptionChange: (value: string) => void;
  onTap: (e: React.MouseEvent<HTMLElement>) => void;
  tapped: boolean;
  anchorRef: (el: HTMLElement | null) => void;
}) {
  const photo = photos[index];
  const [status, setStatus] = useState<'pending' | 'loaded' | 'missing'>('pending');

  return (
    <figure
      ref={anchorRef}
      className={`polaroid ${tapped ? 'is-tapped' : ''}`}
      style={{ animation: `fadeIn 700ms ease ${0.15 * index + 0.3}s both` }}
      onClick={onTap}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          (e.currentTarget as HTMLElement).click();
        }
      }}
      aria-label={`Memory ${index + 1}`}
    >
      {index % 2 === 0 ? <span className="pin" /> : <span className="tape" />}

      <div className="polaroid-photo">
        {/* ---- YOUR PHOTO RENDERS HERE (public/photos/photoN.jpg) ---- */}
        <img
          src={photo.file}
          alt=""
          loading="lazy"
          onError={() => setStatus('missing')}
          onLoad={() => setStatus('loaded')}
          style={status === 'missing' ? { display: 'none' } : undefined}
        />
        {status !== 'loaded' && <Placeholder label={copy.scrapbook.placeholderTop} />}
      </div>

      <figcaption className="polaroid-caption">
        <input
          type="text"
          value={caption}
          onChange={(e) => onCaptionChange(e.target.value)}
          placeholder="write a caption..."
          aria-label={`Caption for memory ${index + 1}`}
          onClick={(e) => e.stopPropagation()}
        />
      </figcaption>
    </figure>
  );
}

export default function Scrapbook({ onMore, onBack }: ScrapbookProps) {
  const [captions, setCaptions] = useState<string[]>(() => photos.map((p) => p.caption));
  const [tapHearts, setTapHearts] = useState<TapHeart[]>([]);
  const [tappedIndex, setTappedIndex] = useState<number | null>(null);
  const [points, setPoints] = useState<{ x: number; y: number }[] | null>(null);

  const heartId = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);

  /* ---- RED STRING: measured from the real frame positions ---- */
  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const stageRect = stage.getBoundingClientRect();
      const pts = frameRefs.current.slice(0, photos.length).map((el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        // the pin sits at the top-centre of each frame
        return {
          x: ((r.left + r.width / 2 - stageRect.left) / stageRect.width) * 100,
          y: ((r.top - stageRect.top) / stageRect.height) * 100,
        };
      });
      if (pts.every(Boolean)) setPoints(pts as { x: number; y: number }[]);
    };

    measure();

    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, { passive: true });
    const settle = window.setTimeout(measure, 400); // once fonts/layout fully settle
    return () => {
      ro.disconnect();
      window.clearTimeout(settle);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, []);

  const stringPath = useMemo(() => {
    if (!points) return '';
    if (points.length < 2) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const mx = (prev.x + curr.x) / 2;
      const my = (prev.y + curr.y) / 2;
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const len = Math.hypot(dx, dy) || 1;
      // push the control point sideways to the segment for an organic sag
      const nx = -dy / len;
      const ny = dx / len;
      const bulge = Math.min(10, len * 0.35) * (i % 2 === 0 ? -1 : 1);
      d += ` Q ${mx + nx * bulge} ${my + ny * bulge} ${curr.x} ${curr.y}`;
    }
    return d;
  }, [points]);

  /* ---- heart burst on tap ---- */
  const spawnHearts = (e: React.MouseEvent<HTMLElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const burst: TapHeart[] = Array.from({ length: 5 }, () => ({
      id: heartId.current++,
      x,
      y,
      tx: (Math.random() - 0.5) * 90,
      tr: (Math.random() - 0.5) * 50,
      size: 12 + Math.random() * 14,
    }));
    setTapHearts((prev) => [...prev, ...burst]);
    window.setTimeout(() => {
      setTapHearts((prev) => prev.filter((h) => !burst.some((b) => b.id === h.id)));
    }, 1400);
  };

  const handleTap = (index: number) => (e: React.MouseEvent<HTMLElement>) => {
    spawnHearts(e);
    setTappedIndex(index);
    window.setTimeout(() => setTappedIndex((cur) => (cur === index ? null : cur)), 900);
  };

  return (
    <section className="scene scrapbook paper-grain">
      <button className="back-btn" onClick={onBack} aria-label="Back to the beginning">
        ← back
      </button>

      <h2 className="scrapbook-heading">{copy.scrapbook.heading}</h2>
      <p className="scrapbook-sub">tap a photo to make the hearts fly</p>

      <div className="scrap-stage" ref={stageRef}>
        {/* ---- THE RED STRING OF FATE (desktop) ---- */}
        {points && (
          <svg className="string-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="string-path" d={stringPath} pathLength={1} vectorEffect="non-scaling-stroke" />
            {points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="0.55"
                fill="var(--string-red)"
                className="string-heart"
                style={{ animationDelay: `${0.6 + i * 0.55}s`, transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            ))}
          </svg>
        )}

        {/* ---- THE FIVE FRAMES (with mobile string connectors between them) ---- */}
        {photos.map((_, i) => (
          <span key={i} className="frame-connector-group">
            <Polaroid
              index={i}
              caption={captions[i]}
              onCaptionChange={(v) =>
                setCaptions((prev) => prev.map((c, j) => (j === i ? v : c)))
              }
              onTap={handleTap(i)}
              tapped={tappedIndex === i}
              anchorRef={(el) => {
                frameRefs.current[i] = el;
              }}
            />
            {i < photos.length - 1 && <MobileConnector />}
          </span>
        ))}

        {tapHearts.map((h) => (
          <span
            key={h.id}
            className="tap-heart"
            style={
              {
                left: h.x,
                top: h.y,
                width: h.size,
                height: h.size,
                color: 'var(--crimson-soft)',
                '--tx': `${h.tx}px`,
                '--tr': `${h.tr}deg`,
              } as React.CSSProperties
            }
          >
            <HeartIcon style={{ width: '100%', height: '100%' }} />
          </span>
        ))}
      </div>

      <div className="scrapbook-more">
        <button className="scr-button" onClick={onMore}>
          {copy.scrapbook.moreButton}
        </button>
      </div>
    </section>
  );
}

/* Small red-string segments with heart knots, shown on mobile between
   the vertically stacked frames. */
function MobileConnector() {
  return (
    <div className="connector" aria-hidden="true">
      <svg viewBox="0 0 46 40">
        <path
          d="M23 0 C 14 10, 32 16, 23 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          transform="translate(17.5 23.5) scale(0.17)"
          d="M16 27.5C10 22.5 3.5 17.2 3.5 11.4 3.5 7.4 6.6 4.5 10.2 4.5c2.4 0 4.5 1.3 5.8 3.3 1.3-2 3.4-3.3 5.8-3.3 3.6 0 6.7 2.9 6.7 6.9 0 5.8-6.5 11.1-12.5 16.1z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
