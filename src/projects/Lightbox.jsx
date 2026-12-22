import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE, metaLine } from './motion.js'

const SWIPE_PX = 70

const slide = {
  enter: (dir) => ({ x: dir * 90, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir * -90, opacity: 0 }),
}

export default function Lightbox({ project, start = 0, onClose }) {
  const [[index, dir], setView] = useState([start, 0])
  const closeRef = useRef(null)
  const photos = project.photos
  const many = photos.length > 1

  const go = useCallback(
    (step) => setView(([i]) => [(i + step + photos.length) % photos.length, step]),
    [photos.length],
  )

  useEffect(() => {
    const keys = { Escape: onClose, ArrowRight: () => go(1), ArrowLeft: () => go(-1) }
    const onKey = (event) => keys[event.key]?.()
    const previousOverflow = document.body.style.overflow
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [go, onClose])

  const photo = photos[index]

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="lightbox-inner"
        initial={{ scale: 0.97, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 12 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-top">
          <span className="lightbox-counter">
            {index + 1} / {photos.length}
          </span>
          <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Cerrar">
            ×
          </button>
        </div>

        <div className="lightbox-stage">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.img
              key={photo.src}
              src={photo.src}
              alt={photo.caption || project.title}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: EASE }}
              drag={many ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > SWIPE_PX && go(info.offset.x < 0 ? 1 : -1)}
              draggable={false}
            />
          </AnimatePresence>
          {many ? (
            <>
              <button type="button" className="lightbox-nav prev" onClick={() => go(-1)} aria-label="Foto anterior">
                ‹
              </button>
              <button type="button" className="lightbox-nav next" onClick={() => go(1)} aria-label="Foto siguiente">
                ›
              </button>
            </>
          ) : null}
        </div>

        <div className="lightbox-caption">
          <span className="lightbox-cat">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{metaLine(project)}</p>
        </div>

        {many ? (
          <div className="lightbox-thumbs">
            {photos.map((thumb, i) => (
              <button
                type="button"
                key={thumb.src}
                className={i === index ? 'is-active' : ''}
                onClick={() => setView([i, i > index ? 1 : -1])}
                aria-label={`Foto ${i + 1}`}
              >
                <img src={thumb.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        ) : null}
      </motion.div>
    </motion.div>
  )
}
