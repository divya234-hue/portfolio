import type { MouseEvent } from 'react'

/** Feeds cursor coordinates to the `.spotlight` CSS class. */
export function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--x', `${e.clientX - r.left}px`)
  el.style.setProperty('--y', `${e.clientY - r.top}px`)
}
