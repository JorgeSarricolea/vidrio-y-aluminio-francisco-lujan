import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import data from './data.json'
import Lightbox from './Lightbox.jsx'
import ProjectCard from './ProjectCard.jsx'
import Stats from './Stats.jsx'
import { riseIn } from './motion.js'
import './projects.css'

const FEATURED_MAX = 6

/** One project per category first (preferring ones with several photos), then the newest. */
function pickFeatured(projects, categories) {
  const leaders = categories
    .map((c) => projects.find((p) => p.category === c && p.photos.length > 1) || projects.find((p) => p.category === c))
    .filter(Boolean)
  const rest = projects.filter((p) => !leaders.includes(p))
  return [...leaders, ...rest].slice(0, FEATURED_MAX)
}

export default function Featured() {
  const [open, setOpen] = useState(null)
  const closeLightbox = useCallback(() => setOpen(null), [])
  const featured = pickFeatured(data.projects, data.categories)

  return (
    <section className="section" id="galeria">
      <motion.h2 {...riseIn(0)}>Proyectos</motion.h2>
      <motion.p className="section-lead" {...riseIn(1)}>
        {data.lead}
      </motion.p>
      <Stats stats={data.stats} registries={data.registries} />
      <div className="project-grid featured-grid">
        {featured.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onOpen={(p, start) => setOpen({ project: p, start })} />
        ))}
      </div>
      <motion.div className="projects-more" {...riseIn(2)}>
        <a className="btn btn-accent" href="/proyectos/">
          Ver todos los proyectos ({data.projects.length})
        </a>
      </motion.div>
      <AnimatePresence>
        {open ? <Lightbox key={open.project.id} project={open.project} start={open.start} onClose={closeLightbox} /> : null}
      </AnimatePresence>
    </section>
  )
}
