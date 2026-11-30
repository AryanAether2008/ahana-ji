import { useEffect, useRef, useState } from 'react';
import { copy, letter } from '../content';
import { HeartIcon, SparkleIcon } from './icons';

interface LetterProps {
  onBack: () => void;
}

function Flower({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none" />
        <path d="M20 16.8c-2.6-2.4-2.6-6 0-8.4 2.6 2.4 2.6 6 0 8.4z" />
        <path d="M20 23.2c-2.6 2.4-2.6 6 0 8.4 2.6-2.4 2.6-6 0-8.4z" />
        <path d="M16.8 20c-2.4-2.6-6-2.6-8.4 0 2.4 2.6 6 2.6 8.4 0z" />
        <path d="M23.2 20c2.4 2.6 6 2.6 8.4 0-2.4-2.6-6-2.6-8.4 0z" />
      </g>
    </svg>
  );
}

function Ribbon({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 34" style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 17 12 6c-3 3.5-3 10.5 0 14l18-3z" />
        <path d="M30 17l18-11c3 3.5 3 10.5 0 14l-18-3z" />
        <circle cx="30" cy="17" r="3.4" fill="currentColor" stroke="none" />
        <path d="M30 20.4V31" />
      </g>
    </svg>
  );
}

export default function Letter({ onBack }: LetterProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paragraphs = letter
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="scene letter-scene paper-grain">
      <button className="back-btn" onClick={onBack} aria-label="Back to the scrapbook">
        ← back
      </button>

      <h2 className="letter-heading">{copy.letterSection.heading}</h2>

      <div className={`stationery ${visible ? 'is-visible' : ''}`} ref={sheetRef}>
        <div className="letter-doodles">
          <Flower style={{ position: 'absolute', top: 14, right: 18, width: 30, height: 30 }} />
          <Flower style={{ position: 'absolute', bottom: 16, left: 16, width: 24, height: 24, transform: 'rotate(-20deg)' }} />
          <Ribbon style={{ position: 'absolute', top: 10, left: '38%', width: 52, height: 30, transform: 'rotate(6deg)' }} />
          <SparkleIcon style={{ position: 'absolute', bottom: 26, right: 30, width: 18, height: 18, transform: 'rotate(12deg)' }} />
          <SparkleIcon style={{ position: 'absolute', top: '42%', left: 12, width: 13, height: 13, opacity: 0.7 }} />
        </div>

        <div className="letter-body">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="letter-signoff">{copy.letterSection.signOff}</p>

        <div className="heart-seal">
          <span className="seal">
            <HeartIcon />
          </span>
        </div>
      </div>
    </section>
  );
}
