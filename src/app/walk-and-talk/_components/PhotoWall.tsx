'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import styles from '../walk.module.css'
import type { Photo } from '../_lib/content'

// Polaroids laid on the sand. Tapping one opens it larger in a native <dialog> (Esc closes it,
// the arrow keys move between photos).

export default function PhotoWall({ photos }: { photos: (Photo & { tilt: number })[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = useCallback((by: number) => {
    setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length))
  }, [photos.length])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const onClose = () => setIndex(null)
    d.addEventListener('keydown', onKey)
    d.addEventListener('close', onClose)
    return () => {
      d.removeEventListener('keydown', onKey)
      d.removeEventListener('close', onClose)
    }
  }, [step])

  const current = index === null ? null : photos[index]

  return (
    <>
      <div className={styles.wallGrid}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            className={styles.polaroid}
            style={{ '--tilt': `${p.tilt}deg` } as React.CSSProperties}
            onClick={() => open(i)}
            aria-label={`Open photo: ${p.caption ?? p.alt}`}
          >
            <span className={styles.polaroidImg}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 760px) 25vw, 50vw" />
            </span>
            <span className={styles.polaroidCaption}>{p.caption}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label="Photo viewer"
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
      >
        {current && (
          <div className={styles.lightboxFrame}>
            <div className={styles.lightboxImg}>
              <Image src={current.src} alt={current.alt} fill sizes="94vw" />
            </div>
            <div className={styles.lightboxBar}>
              <p>{current.caption}</p>
              <div className={styles.lightboxNav}>
                <button type="button" className={styles.iconBtn} onClick={() => step(-1)} aria-label="Previous photo">←</button>
                <button type="button" className={styles.iconBtn} onClick={() => step(1)} aria-label="Next photo">→</button>
                <button type="button" className={styles.iconBtn} onClick={close} aria-label="Close photo">×</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
