import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { EASE, riseIn } from './motion.js'

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView) return undefined
    const controls = animate(reduce ? value : 0, value, {
      duration: reduce ? 0 : 1.4,
      ease: EASE,
      onUpdate: (v) => setShown(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <strong ref={ref}>
      {shown.toLocaleString('es-MX')}
      {suffix}
    </strong>
  )
}

export default function Stats({ stats = [], registries = [] }) {
  return (
    <>
      {stats.length ? (
        <ul className="stats">
          {stats.map((stat, i) => (
            <motion.li className="stat" key={stat.label} {...riseIn(i)}>
              <CountUp value={Number(stat.value) || 0} suffix={stat.suffix || ''} />
              <span>{stat.label}</span>
            </motion.li>
          ))}
        </ul>
      ) : null}
      {registries.length ? (
        <div className="registries">
          <p className="registries-title">Registros y padrones</p>
          <ul>
            {registries.map((item, i) => (
              <motion.li key={item} {...riseIn(i)}>
                {item}
              </motion.li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  )
}
