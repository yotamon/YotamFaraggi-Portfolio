'use client';

import { useState } from 'react';

/** The record on the sleeve. It makes no sound: the artist has done that part already. */
export default function RecordPlayer({ play, pause, title, artist }: { play: string; pause: string; title: string; artist: string }) {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className="en-record" data-on={on} aria-pressed={on} aria-label={on ? pause : play} onClick={() => setOn(now => !now)}>
      <span className="en-disc"><span><b>{title}</b><small>{artist}</small></span></span>
      <span className="en-cue" aria-hidden="true">{on ? pause : play}</span>
    </button>
  );
}
