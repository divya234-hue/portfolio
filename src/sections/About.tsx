import { GitMerge, GraduationCap, Layers, ShieldCheck } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { handleSpotlight } from '../hooks/useSpotlight'

const facts = [
  { icon: GraduationCap, label: 'Studying', value: 'B.Tech AI & Data Science', sub: 'Poornima University · CGPA 8.5' },
  { icon: Layers, label: 'Builds', value: 'Full-stack AI apps', sub: 'Model → FastAPI → React' },
  { icon: GitMerge, label: 'Open source', value: 'Merged PR in GaussX', sub: 'jejjohnson/gaussx #738' },
  { icon: ShieldCheck, label: 'Cares about', value: 'Honest evaluation', sub: 'Tests, limits, human review' },
]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          From data science toward <span className="text-gradient">AI engineering.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted">
          <p>
            I’m a third-year B.Tech student in Artificial Intelligence and Data Science at Poornima University, Jaipur. Coursework
            gave me the foundations: statistics, linear algebra, machine learning and the core CS that keeps systems correct.
            Projects are where I learned what it takes to make a model useful to someone.
          </p>
          <p>
            Most of what I build is end-to-end: train and evaluate a model, put it behind a typed <span className="text-fg">FastAPI</span>{' '}
            service, and give it a <span className="text-fg">React</span> interface people can actually use. Lately that means{' '}
            <span className="text-fg">Generative AI</span>: retrieval-augmented generation, semantic caching, speech with Whisper,
            and LLM workflows with LangChain and LangGraph.
          </p>
          <p>
            I try to be precise about what a system can and can’t do. My projects document their limitations, keep a human in the
            loop where it matters, and report metrics only where they were measured. I also contribute to open source, and I keep
            learning by building, one project at a time.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06}>
              <div
                onMouseMove={handleSpotlight}
                className="spotlight glass h-full rounded-2xl p-5 transition-colors hover:border-line-strong"
              >
                <f.icon size={18} className="mb-4 text-violet" aria-hidden="true" />
                <p className="font-mono text-[11px] tracking-wider text-subtle uppercase">{f.label}</p>
                <p className="mt-1 font-medium text-fg">{f.value}</p>
                <p className="mt-1 text-[13px] text-muted">{f.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
