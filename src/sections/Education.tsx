import { Award, BadgeCheck, GraduationCap } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

const timeline = [
  {
    icon: GraduationCap,
    type: 'Education',
    title: 'B.Tech in Artificial Intelligence and Data Science',
    org: 'Poornima University, Jaipur',
    meta: 'Graduating 2028 · CGPA 8.5 / 10',
    detail: 'Machine learning, deep learning, statistics, data structures, DBMS and computer networks.',
  },
  {
    icon: BadgeCheck,
    type: 'Certification',
    title: 'LangChain and LangGraph',
    org: 'IBM',
    meta: 'Generative AI',
    detail: 'Building LLM applications and stateful agent workflows.',
  },
  {
    icon: Award,
    type: 'Certification',
    title: 'Python',
    org: 'GeeksforGeeks',
    meta: 'Programming',
    detail: 'Python programming fundamentals.',
  },
  {
    icon: BadgeCheck,
    type: 'Certification',
    title: 'Claude certificate',
    org: 'Anthropic',
    meta: 'Generative AI',
    detail: 'Building with Anthropic’s Claude models.',
  },
]

export function Education() {
  return (
    <Section id="education" eyebrow="Education & certifications" title="Foundations, then specialization.">
      <ol className="relative ml-3 border-l border-line sm:ml-4">
        {timeline.map((item, i) => (
          <li key={item.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
            <span className="absolute top-0 -left-[17px] grid size-8 place-items-center rounded-full border border-line-strong bg-elev text-violet shadow-[0_0_0_6px_var(--bg)]">
              <item.icon size={15} aria-hidden="true" />
            </span>
            <Reveal delay={i * 0.05}>
              <div className={`glass rounded-2xl p-5 transition-colors hover:border-line-strong sm:p-6 ${i === 0 ? 'sm:p-7' : ''}`}>
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-[11px] tracking-wider text-violet uppercase">{item.type}</span>
                  <span className="text-[12px] text-subtle">{item.meta}</span>
                </div>
                <h3 className={`font-semibold tracking-tight ${i === 0 ? 'text-xl' : 'text-[17px]'}`}>{item.title}</h3>
                <p className="mt-0.5 text-[14px] text-fg/80">{item.org}</p>
                <p className="mt-2 text-[13.5px] text-muted">{item.detail}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
