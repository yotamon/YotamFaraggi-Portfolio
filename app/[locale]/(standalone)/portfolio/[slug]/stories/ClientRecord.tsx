'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';

export type Stage = { id: string; name: string; who: string; added: { label: string; value: string }[]; note: string };

/** One fictional client, followed through the studio. Nothing is re-entered; the same record grows. */
export default function ClientRecord({ stages, copy }: { stages: Stage[]; copy: Record<'client' | 'next' | 'again' | 'stages' | 'since', string> }) {
  const [at, setAt] = useState(0);
  const last = at === stages.length - 1;
  return (
    <div className="cs-record" data-interactive-proof="cartshift-studio" data-proof-state={stages[at].id}>
      <ol aria-label={copy.stages}>
        {stages.map((stage, index) => (
          <li key={stage.id} aria-current={index === at ? 'step' : undefined} data-done={index < at}>
            <button type="button" onClick={() => setAt(index)}>
              <i aria-hidden="true">{index < at ? <Check size={17} strokeWidth={3.5} /> : index + 1}</i>
              <span>{stage.name}<small>{stage.who}</small></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="cs-sheet" aria-live="polite">
        <header><h3>{copy.client}</h3><p>{copy.since}</p></header>
        <dl>
          {stages.flatMap((stage, index) => stage.added.map(row => (
            <div key={stage.id + row.label} data-new={index === at} data-pending={index > at} aria-hidden={index > at}><dt>{row.label}</dt><dd>{row.value}</dd></div>
          )))}
        </dl>
        <footer>
          <p>{stages[at].note}</p>
          <button type="button" data-proof-action onClick={() => setAt(last ? 0 : at + 1)}>{last ? copy.again : copy.next}</button>
        </footer>
      </div>
    </div>
  );
}
