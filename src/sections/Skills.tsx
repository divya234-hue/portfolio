import { motion } from 'framer-motion'
import { useState } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { skillGroups } from '../data/skills'
import { handleSpotlight } from '../hooks/useSpotlight'

export function Skills() {
  const [filter, setFilter] = useState<string>('all')
  const visible = filter === 'all' ? skillGroups : skillGroups.filter((g) => g.id === filter)

  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="The toolkit behind the projects."
      intro="Grouped by where I use them. Python first, with the libraries and infrastructure that turn models into working software."
    >
      <Reveal>
        <div role="tablist" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
          {[{ id: 'all', title: 'All' }, ...skillGroups].map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={filter === g.id}
              onClick={() => setFilter(g.id)}
              className={`relative rounded-full px-4 py-1.5 text-[13px] transition-colors ${
                filter === g.id ? 'text-bg' : 'text-muted hover:text-fg glass'
              }`}
            >
              {filter === g.id && (
                <motion.span layoutId="skill-pill" className="absolute inset-0 -z-10 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              {g.title}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((group) => (
          <motion.article
            layout
            key={group.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onMouseMove={handleSpotlight}
            className="spotlight glass group rounded-2xl p-6 transition-colors hover:border-line-strong"
          >
            <div className="mb-5 flex items-start justify-between">
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-elev text-violet transition-transform group-hover:scale-105">
                <group.icon size={18} aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-subtle">{String(group.skills.length).padStart(2, '0')}</span>
            </div>
            <h3 className="text-[17px] font-semibold tracking-tight">{group.title}</h3>
            <p className="mt-1 mb-5 text-[13.5px] text-muted">{group.blurb}</p>
            <ul className="flex flex-wrap gap-1.5">
              {group.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-lg border border-line bg-bg/60 px-2.5 py-1 text-[13px] text-fg/90 transition-colors hover:border-violet/50 hover:text-fg"
                >
                  {s}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
