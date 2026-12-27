'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import FluidField from './FluidField';

type Props = { pauseLabel: string; playLabel: string };

/** The animated sculptures plus their pause control, isolated so the page itself stays on the server. */
export default function HeroScene({ pauseLabel, playLabel }: Props) {
  const [paused, setPaused] = useState(false);
  const label = paused ? playLabel : pauseLabel;
  const Icon = paused ? Play : Pause;

  return (
    <>
      <FluidField paused={paused} />
      <button className="yf-hero-pause" type="button" aria-label={label} title={label} onClick={() => setPaused(value => !value)}>
        <Icon size={15} aria-hidden="true" />
      </button>
    </>
  );
}
