'use client';

import { useState } from 'react';

export type Lane = { name: string; from: number; to: number; task: string };
type Props = { lanes: Lane[]; phases: { until: number; title: string; text: string }[]; copy: Record<'slider' | 'before' | 'release' | 'after' | 'quiet' | 'next', string> };
const first = -8;
const last = 4;
const at = (week: number) => `${((week - first) / (last - first)) * 100}%`;

/** Twelve weeks around a release. Dragging shows how many jobs are open at the same time. */
export default function ReleaseScrubber({ lanes, phases, copy }: Props) {
  const [week, setWeek] = useState(-6);
  const phase = phases.find(item => week <= item.until) ?? phases[phases.length - 1];
  const label = week === 0 ? copy.release : (week < 0 ? copy.before : copy.after).replace('{n}', String(Math.abs(week)));
  return (
    <div className="en-timeline" data-interactive-proof="ensemblis" data-proof-state={week}>
      <div className="en-now" aria-live="polite">
        <strong>{label}</strong>
        <h3>{phase.title}</h3>
        <p>{phase.text}</p>
      </div>
      <div className="en-lanes">
        <ul>
          {lanes.map(lane => {
            const open = week >= lane.from && week <= lane.to;
            return (
              <li key={lane.name} data-open={open}>
                <b>{lane.name}</b>
                <div><i style={{ insetInlineStart: at(lane.from), width: `calc(${((lane.to - lane.from) / (last - first)) * 100}% + 4px)` }} /><u style={{ insetInlineStart: at(week) }} /></div>
                <span>{open ? lane.task : copy.quiet}</span>
              </li>
            );
          })}
        </ul>
        <input type="range" min={first} max={last} step={1} value={week} aria-label={copy.slider} aria-valuetext={label} onChange={event => setWeek(Number(event.target.value))} />
      </div>
      <button type="button" data-proof-action onClick={() => setWeek(now => (now >= last ? first : now + 1))}>{copy.next}</button>
    </div>
  );
}
