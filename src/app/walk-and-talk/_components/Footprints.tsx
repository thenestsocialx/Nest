'use client'

import { useEffect, useRef, useState } from 'react'
import styles from '../walk.module.css'

// Two trails of footprints walk in from either side as the reader scrolls, meet in the middle,
// then carry on together down to the water. With reduced motion they are all shown at once.

const W = 980
const H = 300
const MEET = { x: 490, y: 118 }
const SIDE_STEPS = 8
const TOGETHER_STEPS = 6
const TOTAL = SIDE_STEPS + TOGETHER_STEPS

interface Print { x: number; y: number; angle: number }

/** Footprints along a quadratic curve, alternating left and right of the line of travel */
function trail(from: { x: number; y: number }, ctrl: { x: number; y: number }, to: { x: number; y: number }, count: number): Print[] {
  const prints: Print[] = []
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const x = (1 - t) ** 2 * from.x + 2 * (1 - t) * t * ctrl.x + t ** 2 * to.x
    const y = (1 - t) ** 2 * from.y + 2 * (1 - t) * t * ctrl.y + t ** 2 * to.y
    const dx = 2 * (1 - t) * (ctrl.x - from.x) + 2 * t * (to.x - ctrl.x)
    const dy = 2 * (1 - t) * (ctrl.y - from.y) + 2 * t * (to.y - ctrl.y)
    const len = Math.hypot(dx, dy) || 1
    const side = i % 2 === 0 ? 1 : -1
    prints.push({ x: x + (-dy / len) * 7 * side, y: y + (dx / len) * 7 * side, angle: (Math.atan2(dy, dx) * 180) / Math.PI + 90 })
  }
  return prints
}

const LEFT = trail({ x: 30, y: 30 }, { x: 260, y: 30 }, { x: MEET.x - 26, y: MEET.y }, SIDE_STEPS)
const RIGHT = trail({ x: W - 30, y: 30 }, { x: W - 260, y: 30 }, { x: MEET.x + 26, y: MEET.y }, SIDE_STEPS)
const TOGETHER = Array.from({ length: TOGETHER_STEPS }, (_, i) => {
  const y = MEET.y + 26 + i * 25
  const sway = i % 2 === 0 ? 5 : -5
  return [
    { x: MEET.x - 22 + sway, y, angle: 180 },
    { x: MEET.x + 22 + sway, y: y + 6, angle: 180 },
  ]
})

function Foot({ p, visible }: { p: Print; visible: boolean }) {
  return (
    <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.angle.toFixed(1)})`}>
      <g className={`${styles.step} ${visible ? '' : styles.stepHidden}`}>
        <ellipse rx="5.5" ry="9" />
        <circle cx="0" cy="-12.5" r="2.4" />
      </g>
    </g>
  )
}

export default function Footprints() {
  const ref = useRef<SVGSVGElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time switch to the static version
      setShown(TOTAL)
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the trail's top reaches the lower part of the screen, 1 when it's near the top third
      const progress = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.6)))
      setShown(Math.round(progress * TOTAL))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const sideShown = Math.min(shown, SIDE_STEPS)
  const togetherShown = Math.max(0, shown - SIDE_STEPS)

  return (
    <svg ref={ref} className={styles.trail} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Two trails of footprints meet in the middle and walk on together towards the sea.">
      {/* the sea's edge */}
      <path d={`M0 ${H - 14} Q ${W / 8} ${H - 24} ${W / 4} ${H - 14} T ${W / 2} ${H - 14} T ${(3 * W) / 4} ${H - 14} T ${W} ${H - 14}`} stroke="#c9b08a" strokeOpacity=".55" strokeWidth="1.2" fill="none" />
      <circle cx={MEET.x} cy={MEET.y} r="46" fill="#e8c8a0" opacity={sideShown >= SIDE_STEPS ? 0.28 : 0} className={styles.meetGlow} />
      <g fill="#9b6651" fillOpacity=".55">
        {LEFT.map((p, i) => <Foot key={`l${i}`} p={p} visible={i < sideShown} />)}
        {RIGHT.map((p, i) => <Foot key={`r${i}`} p={p} visible={i < sideShown} />)}
      </g>
      <g fill="#9b6651" fillOpacity=".8">
        {TOGETHER.map((pair, i) => pair.map((p, j) => <Foot key={`t${i}${j}`} p={p} visible={i < togetherShown} />))}
      </g>
    </svg>
  )
}
