import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="DOOSSH home"
      className={cn('group inline-flex items-center gap-2 rounded-md', className)}
    >
      <span
        aria-hidden="true"
        className="relative grid size-8 place-items-center rounded-[10px] bg-primary transition-transform duration-300 group-hover:-rotate-6"
      >
        <span className="size-2.5 rounded-full bg-brand" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-foreground">DOOSSH</span>
    </Link>
  )
}
