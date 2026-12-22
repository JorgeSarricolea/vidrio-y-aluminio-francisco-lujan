import { motion } from 'motion/react'
import { metaLine, riseIn } from './motion.js'

export default function ProjectCard({ project, index = 0, onOpen, ref }) {
  const cover = project.photos[0]
  const extra = project.photos.length - 1
  return (
    <motion.article
      ref={ref}
      className="project-card"
      layout
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      {...riseIn(index)}
    >
      <button type="button" className="project-open" onClick={() => onOpen(project, 0)}>
        <span className="project-media">
          <img src={cover.src} alt={cover.caption || project.title} width="800" height="600" loading="lazy" />
          <span className="project-cat">{project.category}</span>
          {extra > 0 ? (
            <span className="project-count">
              +{extra} {extra === 1 ? 'foto' : 'fotos'}
            </span>
          ) : null}
        </span>
        <span className="project-body">
          <span className="project-title">{project.title}</span>
          <span className="project-meta">{metaLine(project)}</span>
        </span>
      </button>
    </motion.article>
  )
}
