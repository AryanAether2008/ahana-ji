import { useState } from 'react';
import { copy } from '../content';
import { HeartIcon } from './icons';

interface OpeningProps {
  onOpen: () => void;
}

export default function Opening({ onOpen }: OpeningProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    // give the envelope animation a beat before switching scenes
    window.setTimeout(onOpen, 1600);
  };

  return (
    <section className="scene opening paper-grain">
      <h1 className="opening-title">{copy.opening.title}</h1>
      <p className="opening-sub">{copy.opening.subtitle}</p>

      <div className="envelope-scene">
        <div className={`envelope ${opened ? 'is-open' : ''}`}>
          <div className="envelope-back" />
          <div className="envelope-card">
            <HeartIcon className="card-heart" style={{ color: '#b45368' }} />
            <span className="card-line">open me, please</span>
          </div>
          <div className="envelope-front">
            <div className="envelope-flap" />
            <div className="envelope-pocket" />
          </div>
          <svg className="envelope-wax" viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="19" fill="#8e2f3f" />
            <circle cx="22" cy="22" r="15.5" fill="none" stroke="#fdf8ef" strokeWidth="1" opacity="0.55" />
            <path
              d="M22 29.5c-4-3.4-8-6.4-8-10 0-2.4 1.9-4.1 4-4.1 1.6 0 3.1.9 4 2.2.9-1.3 2.4-2.2 4-2.2 2.1 0 4 1.7 4 4.1 0 3.6-4 6.6-8 10z"
              fill="#fdf8ef"
            />
          </svg>
        </div>
      </div>

      <div className="opening-btn-wrap">
        <button className="scr-button" onClick={handleOpen} disabled={opened}>
          {copy.opening.button}
        </button>
      </div>
    </section>
  );
}
