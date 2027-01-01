'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { X } from 'lucide-react';

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  closeLabel: string;
  className?: string;
  priority?: boolean;
};

/** A real product screenshot that opens at full size. The native dialog handles focus and Escape. */
export default function Shot({ src, alt, width, height, sizes, closeLabel, className = '', priority }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={`st-shot ${className}`} onClick={() => dialog.current?.showModal()}>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      </button>
      <dialog ref={dialog} className="st-lightbox" aria-label={alt}>
        <button type="button" className="st-lightbox-close" aria-label={closeLabel} onClick={() => dialog.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        {/* Clicking anywhere outside the picture closes it too; the button above is the accessible way. */}
        <div className="st-lightbox-stage" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <Image src={src} alt={alt} width={width} height={height} sizes="96vw" loading="lazy" />
        </div>
      </dialog>
    </>
  );
}
