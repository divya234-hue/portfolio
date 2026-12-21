import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'

/** A short branded intro (about 0.9s). Skipped for reduced motion and repeat visits in a session. */
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
      return sessionStorage.getItem('intro-seen') !== '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!visible) return
    const t = setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem('intro-seen', '1')
      } catch {
        /* ignore */
      }
    }, 900)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid size-14 place-items-center rounded-2xl border border-line-strong bg-elev font-mono text-lg font-semibold"
            >
              <span className="text-gradient">{profile.initials}</span>
            </motion.span>
            <div className="h-px w-40 overflow-hidden bg-line">
              <motion.div
                className="h-full bg-gradient-to-r from-violet to-blue"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
