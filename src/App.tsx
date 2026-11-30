import { useCallback, useEffect, useState } from 'react';
import Opening from './components/Opening';
import Scrapbook from './components/Scrapbook';
import Letter from './components/Letter';
import FloatingHearts from './components/FloatingHearts';
import { MusicOffIcon, MusicOnIcon } from './components/icons';
import { useBgm } from './hooks/useBgm';

type Scene = 'opening' | 'scrapbook' | 'letter';

/* (The background music lives in src/hooks/useBgm.ts — swap the song there
   by replacing public/music/bgm.mp3 with your own file.) */

export default function App() {
  const [scene, setScene] = useState<Scene>('opening');
  const { playing, toggle } = useBgm();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [scene]);

  return (
    <div className="app-root">
      <FloatingHearts />

      <div className="fade-swap" key={scene}>
        {scene === 'opening' && <Opening onOpen={() => setScene('scrapbook')} />}
        {scene === 'scrapbook' && <Scrapbook onMore={() => setScene('letter')} onBack={() => setScene('opening')} />}
        {scene === 'letter' && <Letter onBack={() => setScene('scrapbook')} />}
      </div>

      <button
        className="music-btn"
        onClick={toggle}
        aria-label={playing ? 'Turn music off' : 'Turn music on'}
        title={playing ? 'Turn music off' : 'Turn music on'}
      >
        {playing ? <MusicOnIcon /> : <MusicOffIcon />}
      </button>
    </div>
  );
}
