import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ExternalLink, Info } from 'lucide-react'
import { useState } from 'react'
import { GithubIcon } from '../components/ui/BrandIcons'
import { ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Tag } from '../components/ui/Tag'
import { projects, type Project } from '../data/projects'
import { profile } from '../data/profile'
import { handleSpotlight } from '../hooks/useSpotlight'

function Pipeline({ steps, index }: { steps: string[]; index: number }) {
  return (
    <div className="relative flex h-full min-h-36 flex-col justify-between overflow-hidden bg-elev/60 p-5">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-6 -right-6 size-40 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] transition-transform duration-700 group-hover:scale-125" />
      <span aria-hidden="true" className="absolute top-2 right-4 font-mono text-[56px] leading-none font-semibold text-line-strong select-none">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="relative font-mono text-[11px] text-subtle">pipeline</span>
      <ol className="relative flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="rounded-md border border-line-strong bg-bg/80 px-2 py-1 font-mono text-[11px] text-fg/90 transition-colors group-hover:border-violet/40">
              {s}
            </span>
            {i < steps.length - 1 && (
              <svg width="18" height="8" viewBox="0 0 18 8" aria-hidden="true" className="text-violet">
                <line x1="0" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.2" className="edge-flow" />
                <path d="M13 1l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function ProjectLinks({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href={p.repo} external size="sm" icon={<GithubIcon size={15} />} aria-label={`${p.name} source code on GitHub`}>
        Repository
      </ButtonLink>
      {p.demo && (
        <ButtonLink href={p.demo} external size="sm" variant="primary" icon={<ExternalLink size={14} />} aria-label={`${p.name} live demo`}>
          Live Demo
        </ButtonLink>
      )}
    </div>
  )
}

function ProblemSolution({ p }: { p: Project }) {
  return (
    <dl className="grid gap-4 text-[14.5px] leading-relaxed">
      <div>
        <dt className="mb-1 font-mono text-[11px] tracking-wider text-subtle uppercase">Problem</dt>
        <dd className="text-muted">{p.problem}</dd>
      </div>
      <div>
        <dt className="mb-1 font-mono text-[11px] tracking-wider text-subtle uppercase">Solution</dt>
        <dd className="text-fg/90">{p.solution}</dd>
      </div>
    </dl>
  )
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((h) => (
        <li key={h} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
          <span className="mt-2 size-1 shrink-0 rounded-full bg-violet" aria-hidden="true" />
          {h}
        </li>
      ))}
    </ul>
  )
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <Reveal>
      <article
        onMouseMove={handleSpotlight}
        className="spotlight glass group grid overflow-hidden rounded-3xl transition-colors hover:border-line-strong lg:grid-cols-[1.05fr_1fr]"
      >
        <div className="relative overflow-hidden border-b border-line lg:border-r lg:border-b-0">
          {p.image ? (
            <div className="relative flex h-full min-h-64 items-center bg-elev p-5 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--glow),transparent_60%)]" />
              <img
                src={p.image.src}
                alt={p.image.alt}
                width={1200}
                height={938}
                loading="lazy"
                decoding="async"
                className="relative w-full rounded-xl border border-line-strong shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
          ) : (
            <Pipeline steps={p.pipeline} index={0} />
          )}
        </div>
        <div className="flex flex-col gap-6 p-6 sm:p-8">
          <div>
            <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-wider text-violet uppercase">
              <span>01</span> <span className="text-subtle">·</span> {p.kicker}
            </p>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{p.name}</h3>
          </div>
          <ProblemSolution p={p} />
          <Highlights items={p.highlights} />
          <div className="flex flex-wrap gap-1.5">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          {p.note && (
            <p className="flex gap-2 rounded-xl border border-line bg-bg/50 p-3 text-[12.5px] leading-relaxed text-subtle">
              <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {p.note}
            </p>
          )}
          <div className="mt-auto"><ProjectLinks p={p} /></div>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectCard({ p, index, wide }: { p: Project; index: number; wide?: boolean }) {
  const [open, setOpen] = useState(false)
  const panelId = `${p.id}-details`
  return (
    <Reveal delay={(index % 2) * 0.08} className={`h-full ${wide ? 'md:col-span-2' : ''}`}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        onMouseMove={handleSpotlight}
        className="spotlight glass group flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-line-strong"
      >
        <div className="border-b border-line">
          <Pipeline steps={p.pipeline} index={index} />
        </div>
        <div className="flex flex-1 flex-col gap-5 p-6">
          <div>
            <p className="mb-1.5 font-mono text-[11px] tracking-wider text-violet uppercase">{p.kicker}</p>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${p.name} on GitHub`}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-all group-hover:border-line-strong group-hover:text-fg hover:rotate-45"
              >
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <ProblemSolution p={p} />

          <div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={panelId}
              className="flex items-center gap-1.5 text-[13px] font-medium text-fg/80 transition-colors hover:text-fg"
            >
              Key features
              <ChevronDown size={15} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-3"><Highlights items={p.highlights} /></div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-auto space-y-5">
            {p.note && (
              <p className="flex gap-2 text-[12.5px] text-subtle">
                <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {p.note}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            <ProjectLinks p={p} />
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export function Projects() {
  const [featured, ...rest] = projects
  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title={
        <>
          Systems I’ve designed, built <span className="font-serif font-normal italic">and tested.</span>
        </>
      }
      intro="What each project does, how it’s built, and where it stops."
    >
      <div className="space-y-5">
        <FeaturedCard p={featured} />
        <div className="grid items-start gap-5 md:grid-cols-2">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i + 1} wide={rest.length % 2 === 1 && i === rest.length - 1} />
          ))}
        </div>
      </div>

      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href={`${profile.github}?tab=repositories`} external icon={<GithubIcon size={16} />}>
          More on GitHub <ArrowUpRight size={15} />
        </ButtonLink>
      </Reveal>
    </Section>
  )
}
