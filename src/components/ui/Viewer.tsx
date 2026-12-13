import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'
import { useText } from '../../context/preferences'
import type { Localized } from '../../types'
import { asset } from './Picture'
export function Dialog({
  title,
  close,
  children,
  move,
}: {
  title: ReactNode
  close: () => void
  children: ReactNode
  move?: (n: number) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useText()
  useLayoutEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.classList.contains('stage')) return
        if (move && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault()
          move(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <div className="dialog-head">
        <h3 id="dialog-title">{title}</h3>
        <button className="icon" aria-label={t.close} onClick={close}>
          <X />
        </button>
      </div>
      <div className="dialog-body">{children}</div>
    </dialog>
  )
}
export function Viewer({
  src,
  alt,
  index = 0,
  count = 1,
  move,
}: {
  src: string
  alt: Localized
  index?: number
  count?: number
  move?: (n: number) => void
}) {
  const { t, translate } = useText()
  const [zoom, setZoom] = useState(1)
  const [error, setError] = useState(false)
  const [previous, remember] = useState(src)
  if (previous !== src) {
    remember(src)
    setError(false)
    setZoom(1)
  }
  const start = useRef([0, 0])
  const label = translate(alt)
  return (
    <div className="viewer">
      <div
        key={src}
        className="stage"
        tabIndex={zoom > 1 ? 0 : undefined}
        onTouchStart={(e) => {
          start.current = [e.touches[0].clientX, e.touches[0].clientY]
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current[0]
          if (
            zoom === 1 &&
            Math.abs(dx) > 50 &&
            Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.current[1])
          )
            move?.(dx > 0 ? -1 : 1)
        }}
      >
        {error ? (
          <p role="alert">{t.error}</p>
        ) : (
          <img
            src={asset(src)}
            onError={() => setError(true)}
            style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}
            lang={label.lang}
            alt={label.text}
          />
        )}
      </div>
      <div className="controls flex flex-wrap items-center justify-between">
        {move && (
          <div className="flex items-center">
            <button className="icon" aria-label={t.prev} onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <span aria-live="polite">
              {index + 1} {t.of} {count}
            </span>
            <button className="icon" aria-label={t.next} onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
        {!error && (
          <div className="flex ml-auto">
            <button
              className="icon"
              disabled={zoom === 1}
              aria-label={t.minus}
              onClick={() => setZoom(zoom - 0.5)}
            >
              <ZoomOut />
            </button>
            <button className="icon" aria-label={t.reset} onClick={() => setZoom(1)}>
              <RotateCcw />
            </button>
            <button
              className="icon"
              disabled={zoom >= 4}
              aria-label={t.plus}
              onClick={() => setZoom(zoom + 0.5)}
            >
              <ZoomIn />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
