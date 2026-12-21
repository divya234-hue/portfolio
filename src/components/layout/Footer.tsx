import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile } from '../../data/profile'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from '../ui/BrandIcons'

const year = new Date().getFullYear()

export function Footer() {
  const links = [
    { href: profile.github, label: 'GitHub', icon: <GithubIcon size={16} /> },
    profile.linkedin ? { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon size={16} /> } : null,
    { href: profile.leetcode, label: 'LeetCode', icon: <LeetcodeIcon size={16} /> },
    { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail size={16} /> },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode }[]

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-subtle">
          © {year} {profile.name}. Built with React, TypeScript & Tailwind.
        </p>
        <ul className="flex items-center gap-1">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-label={l.label}
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-line hover:text-fg"
              >
                {l.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
