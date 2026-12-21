import { ArrowUpRight, Code2, GitMerge, Layers, Sparkles } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { profile } from '../data/profile'
import { handleSpotlight } from '../hooks/useSpotlight'

// Only achievements that can be checked through a public link.
const items = [
  {
    icon: Code2,
    title: 'LeetCode problem solving',
    body: 'Practicing data structures and algorithms on LeetCode, with solutions kept in a public practice repository.',
    links: [
      { label: `LeetCode · ${profile.leetcodeUser}`, href: profile.leetcode },
      { label: 'Dsa-practice repo', href: `${profile.github}/Dsa-practice` },
    ],
  },
  {
    icon: GitMerge,
    title: 'Open-source contribution',
    body: 'Pull request #738 merged into GaussX, a JAX library for structured linear algebra and Gaussian primitives.',
    links: [{ label: 'View pull request', href: 'https://github.com/jejjohnson/gaussx/pull/738' }],
  },
  {
    icon: Sparkles,
    title: 'Generative AI certification',
    body: 'Certified in LangChain and LangGraph by IBM, alongside Python (GeeksforGeeks) and a Claude certificate (Anthropic).',
    links: [{ label: 'See certifications', href: '#education' }],
  },
  {
    icon: Layers,
    title: 'End-to-end AI projects',
    body: 'Six AI and ML projects across NLP, speech, computer vision and RAG, each with its source code on GitHub.',
    links: [{ label: 'See projects', href: '#projects' }],
  },
]

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Milestones you can verify." intro="Every item links to its public evidence.">
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((a, i) => (
          <Reveal key={a.title} delay={(i % 2) * 0.06}>
            <article onMouseMove={handleSpotlight} className="spotlight glass flex h-full gap-4 rounded-2xl p-6 transition-colors hover:border-line-strong">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-elev text-violet">
                <a.icon size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{a.body}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {a.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex items-center gap-1 text-[13px] text-fg/80 underline-offset-4 hover:text-fg hover:underline"
                    >
                      {l.label} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
