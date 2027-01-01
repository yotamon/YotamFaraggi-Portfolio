'use client';

import { useState } from 'react';

type Verdict = 'mismatch' | 'timing' | 'unknown';
export type Paper = { id: string; title: string; from: string; rows: { label: string; value: string; finding?: Verdict[] }[]; missing?: string };
export type Finding = { id: Verdict; question: string; verdict: string; text: string };

/** Three fictional documents and the findings drawn from them. A finding always points at its evidence. */
export default function EvidenceDesk({ papers, findings, copy }: {
  papers: Paper[];
  findings: Finding[];
  copy: Record<'group' | 'accept' | 'accepted' | 'reopen' | 'note', string>;
}) {
  const [open, setOpen] = useState<Verdict>('mismatch');
  const [accepted, setAccepted] = useState<Verdict[]>([]);
  const current = findings.find(finding => finding.id === open) ?? findings[0];
  const isAccepted = accepted.includes(open);

  return (
    <div className="rf-desk" data-interactive-proof="rightflow" data-proof-state={`${open}-${isAccepted}`} data-finding={open}>
      <div className="rf-papers">
        {papers.map(paper => (
          <article key={paper.id} data-paper={paper.id}>
            <h3>{paper.title}</h3>
            <p>{paper.from}</p>
            {paper.missing && <p className="rf-missing" data-hit={open === 'unknown'}>{paper.missing}</p>}
            <dl>
              {paper.rows.map(row => (
                <div key={row.label} data-hit={Boolean(row.finding?.includes(open))}>
                  <dt>{row.label}</dt><dd><bdi>{row.value}</bdi></dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <div className="rf-findings">
        <div role="group" aria-label={copy.group}>
          {findings.map(finding => (
            <button type="button" key={finding.id} data-verdict={finding.id} aria-pressed={open === finding.id} onClick={() => setOpen(finding.id)}>
              {finding.question}
            </button>
          ))}
        </div>
        <div className="rf-verdict" aria-live="polite" data-verdict={current.id}>
          <h3>{current.verdict}</h3>
          <p>{current.text}</p>
          <div>
            <button type="button" data-proof-action
              onClick={() => setAccepted(now => (now.includes(open) ? now.filter(id => id !== open) : [...now, open]))}>
              {isAccepted ? copy.reopen : copy.accept}
            </button>
            <span>{isAccepted ? copy.accepted : copy.note}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
