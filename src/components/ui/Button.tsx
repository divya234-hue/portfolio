import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-fg text-bg hover:shadow-[0_0_0_4px_var(--glow)] hover:-translate-y-0.5',
  secondary:
    'glass text-fg hover:border-line-strong hover:-translate-y-0.5',
  ghost: 'text-muted hover:text-fg hover:bg-line',
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
  size?: 'sm' | 'md'
}

/** Every button on the site navigates somewhere, so they are all real links. */
export function ButtonLink({ variant = 'secondary', icon, external, size = 'md', className = '', children, ...rest }: ButtonLinkProps) {
  const pad = size === 'sm' ? 'h-9 px-3.5 text-[13px]' : 'h-11 px-5 text-sm'
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ${pad} ${styles[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon}
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
