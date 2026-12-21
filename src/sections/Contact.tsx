import { Check, Copy, Loader2, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from '../components/ui/BrandIcons'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { profile } from '../data/profile'

/**
 * The form posts to Formspree when VITE_FORMSPREE_ID is set (see README).
 * Without it, it opens the visitor's email app with the message pre-filled,
 * so the form always works, even on a static host with no backend.
 */
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputCls =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-colors outline-none focus:border-violet/60 focus:ring-4 focus:ring-[var(--glow)]'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const socials = [
    { href: profile.github, label: 'GitHub', handle: `@${profile.githubUser}`, icon: <GithubIcon size={17} /> },
    profile.linkedin ? { href: profile.linkedin, label: 'LinkedIn', handle: 'Connect', icon: <LinkedinIcon size={17} /> } : null,
    { href: profile.leetcode, label: 'LeetCode', handle: profile.leetcodeUser, icon: <LeetcodeIcon size={17} /> },
  ].filter((s): s is NonNullable<typeof s> => s !== null)

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Have an interesting AI problem?{' '}
          <span className="text-gradient">Let’s build something intelligent together.</span>
        </>
      }
      intro="I’m looking for AI/ML internships and open to collaborating on projects. The fastest way to reach me is email."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="flex flex-col gap-3">
          <div className="glass rounded-2xl p-6">
            <p className="mb-1 font-mono text-[11px] tracking-wider text-subtle uppercase">Email</p>
            <a href={`mailto:${profile.email}`} className="text-lg font-medium break-all hover:text-violet">
              {profile.email}
            </a>
            <div className="mt-4 flex gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                <Mail size={14} /> Send email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="glass inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors hover:border-line-strong"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
          </div>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center justify-between rounded-2xl px-6 py-4 transition-colors hover:border-line-strong"
            >
              <span className="flex items-center gap-3 font-medium">{s.icon} {s.label}</span>
              <span className="font-mono text-[12.5px] text-muted transition-colors group-hover:text-fg">{s.handle}</span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="glass flex h-full flex-col gap-4 rounded-2xl p-6 sm:p-7" noValidate={false}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-fg/85">Name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={inputCls} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-fg/85">Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputCls} />
              </label>
            </div>
            <label className="flex flex-1 flex-col">
              <span className="mb-1.5 block text-[13px] font-medium text-fg/85">Message</span>
              <textarea
                name="message"
                required
                minLength={10}
                rows={6}
                placeholder="Tell me about the role, the project or the problem you’re working on…"
                className={`${inputCls} flex-1 resize-none`}
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p role="status" aria-live="polite" className="text-[13px] text-muted">
                {status === 'sent' && (FORMSPREE_ID ? 'Thanks! Your message has been sent.' : 'Your email app should open with the message ready to send.')}
                {status === 'error' && <span className="text-red-500">Something went wrong. Please email me directly.</span>}
              </p>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-6 text-sm font-medium text-white shadow-[0_8px_30px_-8px_rgb(124_58_237/0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-8px_rgb(124_58_237/0.75)] disabled:opacity-60"
              >
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                Send message
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
