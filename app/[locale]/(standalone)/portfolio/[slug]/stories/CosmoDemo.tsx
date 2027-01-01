'use client';

import { CheckSquare, FileText, StickyNote, User, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

type Step = 'idle' | 'proposed' | 'applied';
type Props = {
  note: string;
  items: { kind: 'person' | 'file' | 'task'; title: string; why: string }[];
  copy: Record<'noteTitle' | 'ask' | 'approve' | 'discard' | 'undo' | 'idle' | 'proposed' | 'applied', string>;
};
const icons: Record<string, LucideIcon> = { person: User, file: FileText, task: CheckSquare };

/** Cosmo's contract in miniature: it drafts a change, a person decides, and the change can be undone. */
export default function CosmoDemo({ note, items, copy }: Props) {
  const [step, setStep] = useState<Step>('idle');
  return (
    <div className="sl-cosmo" data-interactive-proof="starlinker" data-proof-state={step}>
      <div className="sl-cosmo-note">
        <h3><StickyNote size={20} aria-hidden="true" />{copy.noteTitle}</h3>
        <p>{note}</p>
      </div>
      <ul className="sl-cosmo-items">
        {items.map((item, index) => {
          const Icon = icons[item.kind];
          return (
            <li key={item.title} style={{ transitionDelay: step === 'proposed' ? `${index * 90}ms` : '0ms' }} aria-hidden={step === 'idle'}>
              <em>{item.why}</em>
              <span><Icon size={18} aria-hidden="true" />{item.title}</span>
            </li>
          );
        })}
      </ul>
      <div className="sl-cosmo-bar">
        <p aria-live="polite">{copy[step]}</p>
        <div>
          {step === 'idle' && <button type="button" data-proof-action onClick={() => setStep('proposed')}>{copy.ask}</button>}
          {step === 'proposed' && <>
            <button type="button" data-proof-action onClick={() => setStep('applied')}>{copy.approve}</button>
            <button type="button" className="sl-quiet" onClick={() => setStep('idle')}>{copy.discard}</button>
          </>}
          {step === 'applied' && <button type="button" className="sl-quiet" data-proof-action onClick={() => setStep('proposed')}>{copy.undo}</button>}
        </div>
      </div>
    </div>
  );
}
