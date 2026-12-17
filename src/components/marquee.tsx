import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

/** A band of words that drifts sideways, with a button to stop it. */
export function Marquee({ items }: { items: readonly string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee" data-paused={paused}>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {items.map((item) => <span key={item}>{item}<i /></span>)}
          </div>
        ))}
      </div>
      <button type="button" className="marquee-toggle" aria-label={paused ? 'Play moving text' : 'Pause moving text'} onClick={() => setPaused((p) => !p)}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
