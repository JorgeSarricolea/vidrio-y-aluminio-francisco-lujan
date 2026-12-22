export const EASE = [0.22, 1, 0.36, 1]

export const riseIn = (index = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.6, ease: EASE, delay: (index % 6) * 0.06 },
})

export const metaLine = (project) => [project.location, project.year].filter(Boolean).join(' · ')
