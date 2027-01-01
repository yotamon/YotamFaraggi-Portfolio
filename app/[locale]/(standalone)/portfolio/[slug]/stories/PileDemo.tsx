'use client';

import Image from 'next/image';
import { useState } from 'react';

type Move = { id: string; face: number; name: string; title: string; text: string };
type Props = {
  moves: Move[];
  copy: Record<'hand' | 'pile' | 'limit' | 'noLimit' | 'rivalEmpty' | 'rivalPile' | 'rival' | 'start' | 'startText' | 'again' | 'empty', string>;
};
const face = (index: number) => `/images/work/pileheads/face-${index}.webp`;
/** 4, 7 and 9: what is already on the table. */
const pile = [3, 6, 8];

/** One real decision from the game. The rule text is the rule the engine applies. */
export default function PileDemo({ moves, copy }: Props) {
  const [played, setPlayed] = useState<Move | null>(null);
  const id = played?.id;
  const pileLeft = id === 'burn' || id === 'dump' ? [] : pile;
  return (
    <div className="ph-demo" data-interactive-proof="pileheads" data-proof-state={id ?? 'start'}>
      <div className="ph-demo-table">
        <div className="ph-rival">
          <p>{copy.rival}</p>
          <div className="ph-rival-cards">
            {id === 'dump'
              ? pile.map(card => <Image key={card} src={face(card)} alt="" width={280} height={394} sizes="90px" />)
              : [0, 1, 2].map(card => <Image key={card} src="/images/work/pileheads/back.webp" alt="" width={280} height={394} sizes="90px" />)}
          </div>
          <p className="ph-small">{id === 'dump' ? copy.rivalPile : copy.rivalEmpty}</p>
        </div>
        <div className="ph-pile" role="img" aria-label={pileLeft.length ? copy.pile : copy.empty}>
          {pileLeft.map(card => <Image key={card} src={face(card)} alt="" width={280} height={394} sizes="200px" />)}
          {played && id !== 'burn' && id !== 'dump' && <Image key={played.id} className="ph-played" src={face(played.face)} alt="" width={280} height={394} sizes="200px" />}
          {!pileLeft.length && <span>{copy.empty}</span>}
        </div>
        <p className="ph-limit" data-open={played ? id !== 'ghost' : false}>{!played || id === 'ghost' ? copy.limit : copy.noLimit}</p>
      </div>
      <div className="ph-demo-side">
        <div aria-live="polite" className="ph-result">
          <h3>{played ? played.title : copy.start}</h3>
          <p>{played ? played.text : copy.startText}</p>
        </div>
        <div className="ph-hand" role="group" aria-label={copy.hand}>
          {moves.map(move => (
            <button type="button" key={move.id} data-proof-action aria-pressed={id === move.id} aria-label={move.name} onClick={() => setPlayed(move)}>
              <Image src={face(move.face)} alt="" width={280} height={394} sizes="(max-width: 860px) 22vw, 150px" />
            </button>
          ))}
        </div>
        <button type="button" className="ph-again" disabled={!played} onClick={() => setPlayed(null)}>{copy.again}</button>
      </div>
    </div>
  );
}
