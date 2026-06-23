import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'

export function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const [ref, inView] = useInView()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    let start = 0
    const end = value
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.floor(eased * end)
      setCount(start)
      if (progress < 1) requestAnimationFrame(tick)
      else setCount(end)
    }

    requestAnimationFrame(tick)
  }, [inView, value, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}
