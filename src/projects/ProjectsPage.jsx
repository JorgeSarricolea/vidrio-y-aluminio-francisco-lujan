import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import data from './data.json'
import Lightbox from './Lightbox.jsx'
import ProjectCard from './ProjectCard.jsx'
import Stats from './Stats.jsx'
import { riseIn } from './motion.js'

const ALL = 'Todos'

export default function ProjectsPage() {
  const { site, projects, categories, stats, registries } = data
  const [active, setActive] = useState(ALL)
  const [open, setOpen] = useState(null)
  const closeLightbox = useCallback(() => setOpen(null), [])

  const counts = useMemo(
    () => Object.fromEntries([[ALL, projects.length], ...categories.map((c) => [c, projects.filter((p) => p.category === c).length])]),
    [projects, categories],
  )
  const visible = active === ALL ? projects : projects.filter((p) => p.category === active)

  return (
    <div className={`page family-${site.family} projects-page`}>
      <div className="atmosphere" aria-hidden="true" />
      <header className="top">
        <a className="brand" href="/">
          {site.logo ? (
            <img className="mark mark-logo" src={site.logo} alt={`Logo ${site.brand}`} width="40" height="40" />
          ) : (
            <span className="mark">{site.initials}</span>
          )}
          <span>{site.brand}</span>
        </a>
        <nav className="nav" aria-label="Principal">
          <a href="/">Inicio</a>
          <a href="/#servicios">Servicios</a>
          <a href="/#zona">Contacto</a>
        </nav>
        <a className="btn btn-accent btn-sm" href={site.whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>

      <main>
        <section className="section projects-hero">
          <motion.a className="back-link" href="/" {...riseIn(0)}>
            ← Volver al inicio
          </motion.a>
          <motion.p className="kicker" {...riseIn(1)}>
            {site.type} · {site.city}
          </motion.p>
          <motion.h1 {...riseIn(2)}>Proyectos</motion.h1>
          <motion.p className="section-lead" {...riseIn(3)}>
            {data.lead} Filtra por tipo de trabajo y toca cualquier obra para ver todas sus fotos.
          </motion.p>
          <Stats stats={stats} registries={registries} />
        </section>

        <section className="section projects-list">
          <div className="filters" role="toolbar" aria-label="Filtrar por tipo de trabajo">
            {[ALL, ...categories].map((category) => (
              <button
                type="button"
                key={category}
                className={`filter${active === category ? ' is-active' : ''}`}
                aria-pressed={active === category}
                onClick={() => setActive(category)}
              >
                {active === category ? (
                  <motion.span className="filter-pill" layoutId="filter-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                ) : null}
                <span className="filter-label">
                  {category} <small>{counts[category]}</small>
                </span>
              </button>
            ))}
          </div>

          <motion.div className="project-grid" layout>
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpen={(p, start) => setOpen({ project: p, start })}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <motion.section className="section projects-cta" {...riseIn(0)}>
          <h2>¿Tienes una obra en mente?</h2>
          <p className="section-lead">Cuéntanos qué necesitas y agendamos una visita de inspección.</p>
          <div className="cta-row">
            <a className="btn btn-accent" href={site.whatsapp} target="_blank" rel="noreferrer">
              Cotizar por WhatsApp
            </a>
            <a className="btn btn-ghost" href={site.call}>
              Llamar {site.phone}
            </a>
          </div>
        </motion.section>
      </main>

      <footer className="foot">
        <div>
          <strong style={{ color: 'var(--fg)' }}>{site.brand}</strong>
          <div>
            {site.type} · {site.city}
          </div>
        </div>
        <div className="cta-row">
          <a className="btn btn-accent btn-sm" href={site.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="btn btn-ghost btn-sm" href={site.call}>
            {site.phone}
          </a>
        </div>
      </footer>

      <AnimatePresence>
        {open ? <Lightbox key={open.project.id} project={open.project} start={open.start} onClose={closeLightbox} /> : null}
      </AnimatePresence>
    </div>
  )
}
