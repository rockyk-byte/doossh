import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type CtaLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'text'
  className?: string
}

export function CtaLink({ href, children, variant = 'primary', className }: CtaLinkProps) {
  const styles = {
    primary: 'h-12 rounded-full bg-primary px-6 text-primary-foreground hover:bg-foreground',
    outline: 'h-12 rounded-full border border-foreground/20 bg-background px-6 text-foreground hover:border-primary hover:text-primary',
    text: 'h-10 text-primary underline-offset-4 hover:underline',
  }[variant]

  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors duration-300 sm:text-base',
        styles,
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}
