import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { HeroVisual } from '../components/hero/HeroVisual'
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { ButtonLink } from '../components/ui/Button'
import { profile } from '../data/profile'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const item = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } }

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* background: grid + two restrained color fields */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.22),transparent)] blur-3xl dark:bg-[radial-gradient(closest-side,rgb(124_58_237/0.28),transparent)]" />
      <div className="pointer-events-none absolute top-40 right-[-10%] -z-10 h-[380px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.16),transparent)] blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.a
            {...item(0.05)}
            href="#contact"
            className="glass mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2.5 text-[13px] text-muted transition-colors hover:text-fg"
          >
            <span className="size-2 animate-pulse-dot rounded-full bg-green-500" />
            {profile.availability}
          </motion.a>

          <motion.p {...item(0.12)} className="mb-4 font-mono text-sm text-muted">
            Hi, I’m <span className="text-fg">{profile.name}</span> <span className="text-subtle">/</span>{' '}
            <span className="text-gradient font-medium">{profile.role}</span>
          </motion.p>

          <motion.h1
            {...item(0.2)}
            className="text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.1rem]"
          >
            Building{' '}
            <span className="font-serif font-normal tracking-normal italic text-gradient pr-1">intelligent</span>{' '}
            systems that solve real‑world problems.
          </motion.h1>

          <motion.p {...item(0.3)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Aspiring AI Engineer passionate about Machine Learning, Generative AI, and building practical AI-powered applications.
          </motion.p>

          <motion.p {...item(0.36)} className="mt-3 max-w-xl text-[15px] leading-relaxed text-subtle">
            B.Tech in AI &amp; Data Science at Poornima University. I build end-to-end: model, FastAPI backend, React interface,
            and the tests in between.
          </motion.p>

          <motion.div {...item(0.44)} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" variant="primary" icon={null}>
              View Projects <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href={profile.resume} download icon={<Download size={16} />}>
              Download Resume
            </ButtonLink>
            <ButtonLink href={profile.github} external variant="ghost" icon={<GithubIcon size={17} />} aria-label="GitHub profile">
              <span className="hidden sm:inline">GitHub</span>
            </ButtonLink>
            {profile.linkedin && (
              <ButtonLink href={profile.linkedin} external variant="ghost" icon={<LinkedinIcon size={17} />} aria-label="LinkedIn profile">
                <span className="hidden sm:inline">LinkedIn</span>
              </ButtonLink>
            )}
          </motion.div>

          <motion.p {...item(0.52)} className="mt-10 flex items-center gap-2 text-[13px] text-subtle">
            <MapPin size={14} /> {profile.location}
          </motion.p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
