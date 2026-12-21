import { useEffect, useState } from 'react'

/**
 * Live, unauthenticated reads from the public GitHub REST API.
 * Results are cached in sessionStorage for 30 minutes to stay well within rate limits.
 * Nothing is ever invented: if a request fails, the UI shows links instead of numbers.
 */

export interface GhUser {
  public_repos: number
  followers: number
  created_at: string
  html_url: string
}
export interface GhRepo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
}
export interface GhPull {
  title: string
  html_url: string
  number: number
  repository_url: string
  closed_at: string
}

interface GitHubData {
  user: GhUser | null
  repos: GhRepo[] | null
  pulls: GhPull[] | null
  mergedCount: number | null
}

const TTL = 30 * 60 * 1000

async function cachedJson<T>(url: string): Promise<T> {
  const key = `gh:${url}`
  try {
    const raw = sessionStorage.getItem(key)
    if (raw) {
      const { t, d } = JSON.parse(raw)
      if (Date.now() - t < TTL) return d as T
    }
  } catch {
    /* ignore cache errors */
  }
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  const d = (await res.json()) as T
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d }))
  } catch {
    /* ignore quota errors */
  }
  return d
}

export function useGitHub(username: string) {
  const [data, setData] = useState<GitHubData>({ user: null, repos: null, pulls: null, mergedCount: null })
  const [status, setStatus] = useState<'loading' | 'ready' | 'partial' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    const api = 'https://api.github.com'
    const prQuery = encodeURIComponent(`author:${username} type:pr is:merged -user:${username}`)

    Promise.allSettled([
      cachedJson<GhUser>(`${api}/users/${username}`),
      cachedJson<GhRepo[]>(`${api}/users/${username}/repos?sort=pushed&per_page=100`),
      cachedJson<{ total_count: number; items: GhPull[] }>(`${api}/search/issues?q=${prQuery}&sort=updated&per_page=8`),
    ]).then(([u, r, p]) => {
      if (cancelled) return
      const next: GitHubData = {
        user: u.status === 'fulfilled' ? u.value : null,
        repos: r.status === 'fulfilled' ? r.value : null,
        pulls: p.status === 'fulfilled' ? p.value.items : null,
        mergedCount: p.status === 'fulfilled' ? p.value.total_count : null,
      }
      setData(next)
      const ok = [u, r, p].filter((x) => x.status === 'fulfilled').length
      setStatus(ok === 3 ? 'ready' : ok === 0 ? 'error' : 'partial')
    })
    return () => {
      cancelled = true
    }
  }, [username])

  return { ...data, status }
}
