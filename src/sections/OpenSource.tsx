import { ArrowUpRight, FolderGit2, GitMerge, GitPullRequest, Star, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GithubIcon } from '../components/ui/BrandIcons'
import { ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { profile } from '../data/profile'
import { useGitHub } from '../hooks/useGitHub'
import { handleSpotlight } from '../hooks/useSpotlight'

const langColors: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  'Jupyter Notebook': '#DA5B0B',
  HTML: '#e34c26',
  CSS: '#663399',
  Java: '#b07219',
  R: '#198CE7',
}

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000)
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return months < 12 ? `${months}mo ago` : `${Math.floor(months / 12)}y ago`
}

function Stat({ icon: Icon, label, value }: { icon: typeof Star; label: string; value: number | null | undefined }) {
  return (
    <div className="glass rounded-2xl p-5">
      <Icon size={16} className="mb-3 text-violet" aria-hidden="true" />
      <p className="text-2xl font-semibold tracking-tight tabular-nums">
        {value == null ? <span className="inline-block h-7 w-10 animate-pulse rounded bg-line align-middle" aria-label="Loading" /> : value}
      </p>
      <p className="mt-0.5 text-[13px] text-muted">{label}</p>
    </div>
  )
}

export function OpenSource() {
  const { user, repos, pulls, mergedCount, status } = useGitHub(profile.githubUser)
  const [chartOk, setChartOk] = useState(true)

  const own = useMemo(() => (repos ?? []).filter((r) => !r.fork && !r.archived), [repos])
  const recent = own.slice(0, 6)
  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    own.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1))
    const total = [...counts.values()].reduce((a, b) => a + b, 0)
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, n]) => ({ name, pct: Math.round((n / total) * 100) }))
  }, [own])

  return (
    <Section
      id="open-source"
      eyebrow="GitHub & open source"
      title="Work in public."
      intro="Live from the GitHub API. If the API is unavailable, you’ll see links instead of numbers, never estimates."
    >
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Reveal><Stat icon={FolderGit2} label="Public repositories" value={status === 'error' ? undefined : user?.public_repos} /></Reveal>
        <Reveal delay={0.05}><Stat icon={Users} label="Followers" value={status === 'error' ? undefined : user?.followers} /></Reveal>
        <Reveal delay={0.1}><Stat icon={GitMerge} label="Merged PRs to other projects" value={status === 'error' ? undefined : mergedCount} /></Reveal>
        <Reveal delay={0.15}>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass group flex h-full flex-col justify-between rounded-2xl p-5 transition-colors hover:border-line-strong"
          >
            <GithubIcon size={18} />
            <span>
              <span className="flex items-center gap-1 font-medium">
                @{profile.githubUser} <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="text-[13px] text-muted">View full profile</span>
            </span>
          </a>
        </Reveal>
      </div>

      {status === 'error' && (
        <p role="status" className="mt-4 text-[13px] text-subtle">
          GitHub’s API couldn’t be reached right now (it limits unauthenticated requests). Everything is still available on{' '}
          <a className="text-fg underline underline-offset-4" href={profile.github} target="_blank" rel="noopener noreferrer">the profile</a>.
        </p>
      )}

      {/* Contribution activity */}
      {chartOk && (
        <Reveal className="mt-5 min-w-0">
          <div className="glass overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">Contribution activity</h3>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-[12px] text-subtle hover:text-fg">
                Last 12 months · GitHub
              </a>
            </div>
            <div className="overflow-x-auto">
              <img
                src={`https://ghchart.rshah.org/8b5cf6/${profile.githubUser}`}
                alt={`GitHub contribution calendar for ${profile.githubUser} over the last year`}
                loading="lazy"
                onError={() => setChartOk(false)}
                className="min-w-[680px] w-full opacity-90 dark:opacity-100 dark:[filter:brightness(1.1)]"
              />
            </div>
          </div>
        </Reveal>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Recently active repositories */}
        <Reveal className="min-w-0">
          <div className="glass h-full rounded-2xl p-5 sm:p-6">
            <h3 className="mb-4 text-[15px] font-semibold">Recently active repositories</h3>
            {repos === null && status === 'loading' && (
              <ul className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <li key={i} className="h-12 animate-pulse rounded-xl bg-line" />)}</ul>
            )}
            {repos === null && status !== 'loading' && (
              <ButtonLink href={`${profile.github}?tab=repositories`} external size="sm" icon={<GithubIcon size={15} />}>Browse repositories</ButtonLink>
            )}
            <ul className="divide-y divide-line">
              {recent.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseMove={handleSpotlight}
                    className="spotlight group -mx-2 flex items-center justify-between gap-4 rounded-xl px-2 py-3"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-[13.5px] text-fg">{r.name}</span>
                      {r.description && <span className="block truncate text-[12.5px] text-muted">{r.description}</span>}
                    </span>
                    <span className="flex shrink-0 items-center gap-3 text-[12px] text-subtle">
                      {r.language && (
                        <span className="hidden items-center gap-1.5 sm:flex">
                          <span className="size-2 rounded-full" style={{ background: langColors[r.language] ?? 'var(--subtle)' }} />
                          {r.language}
                        </span>
                      )}
                      {r.stargazers_count > 0 && <span className="flex items-center gap-1"><Star size={12} />{r.stargazers_count}</span>}
                      <span>{timeAgo(r.pushed_at)}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-col gap-5">
          {/* Open-source contributions */}
          <Reveal>
            <div className="glass rounded-2xl p-5 sm:p-6">
              <h3 className="mb-4 flex items-center gap-2 text-[15px] font-semibold">
                <GitPullRequest size={16} className="text-violet" aria-hidden="true" /> Merged pull requests
              </h3>
              <a
                href="https://github.com/jejjohnson/gaussx/pull/738"
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-3 block rounded-xl border border-violet/30 bg-violet/5 p-4 transition-colors hover:border-violet/60"
              >
                <span className="flex items-center justify-between font-mono text-[13px]">
                  jejjohnson/gaussx <span className="flex items-center gap-1 text-violet"><GitMerge size={13} /> #738</span>
                </span>
                <span className="mt-1 block text-[12.5px] text-muted">
                  Contribution to GaussX: structured linear algebra and Gaussian primitives for JAX.
                </span>
              </a>
              {pulls && pulls.filter((p) => !(p.number === 738 && p.repository_url.endsWith('/gaussx'))).length > 0 && (
                <ul className="space-y-1">
                  {pulls
                    .filter((p) => !(p.number === 738 && p.repository_url.endsWith('/gaussx')))
                    .slice(0, 4)
                    .map((p) => (
                      <li key={p.html_url}>
                        <a href={p.html_url} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-3 rounded-lg px-1 py-1.5 text-[13px] hover:bg-line">
                          <span className="truncate text-fg/90">{p.title}</span>
                          <span className="shrink-0 font-mono text-[11px] text-subtle">{p.repository_url.split('/repos/')[1]}</span>
                        </a>
                      </li>
                    ))}
                </ul>
              )}
              <a
                href={`https://github.com/pulls?q=is%3Apr+author%3A${profile.githubUser}+is%3Amerged`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[12.5px] text-muted hover:text-fg"
              >
                All pull requests <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>

          {/* Languages */}
          {languages.length > 0 && (
            <Reveal>
              <div className="glass rounded-2xl p-5 sm:p-6">
                <h3 className="mb-4 text-[15px] font-semibold">Languages across my repositories</h3>
                <div className="mb-4 flex h-2 overflow-hidden rounded-full bg-line">
                  {languages.map((l) => (
                    <span key={l.name} style={{ width: `${l.pct}%`, background: langColors[l.name] ?? 'var(--subtle)' }} title={`${l.name} ${l.pct}%`} />
                  ))}
                </div>
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-muted">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: langColors[l.name] ?? 'var(--subtle)' }} />
                      {l.name} <span className="text-subtle">{l.pct}%</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11.5px] text-subtle">Share of non-fork repositories by primary language.</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  )
}
