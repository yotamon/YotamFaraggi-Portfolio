'use client';

import { useState } from 'react';

type Props = {
  parts: { id: string; name: string; without: string }[];
  copy: Record<'all' | 'reset' | 'alarm' | 'full' | 'bare' | 'stop' | 'snooze', string>;
};

/** Turn off everything clever. The alarm itself has no switch, because it depends on none of these. */
export default function FailureTest({ parts, copy }: Props) {
  const [off, setOff] = useState<string[]>([]);
  const bare = off.length === parts.length;
  const last = parts.find(part => part.id === off[off.length - 1]);
  return (
    <div className="wm-test" data-interactive-proof="wakemyway" data-proof-state={off.length}>
      <div className="wm-switches">
        {parts.map(part => (
          <button key={part.id} type="button" role="switch" aria-checked={!off.includes(part.id)}
            onClick={() => setOff(now => (now.includes(part.id) ? now.filter(id => id !== part.id) : [...now, part.id]))}>
            <span>{part.name}</span><i aria-hidden="true" />
          </button>
        ))}
        <button type="button" className="wm-all" data-proof-action onClick={() => setOff(bare ? [] : parts.map(part => part.id))}>{bare ? copy.reset : copy.all}</button>
      </div>
      <div className="wm-ringing" data-bare={bare} style={{ '--left': 1 - off.length / parts.length } as React.CSSProperties}>
        <p>{copy.alarm}</p>
        <strong><bdi>06:30</bdi></strong>
        <p aria-live="polite">{bare ? copy.bare : last ? last.without : copy.full}</p>
        <div aria-hidden="true"><span>{copy.stop}</span><span>{copy.snooze}</span></div>
      </div>
    </div>
  );
}
