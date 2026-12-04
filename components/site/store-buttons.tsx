import { appLinks } from '@/lib/site'
import { cn } from '@/lib/utils'

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path fill="currentColor" d="M4 2.8v18.4c0 .5.5.8.9.6L20.2 13a1.1 1.1 0 0 0 0-2L4.9 2.2c-.4-.2-.9.1-.9.6Z" />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.3-.1 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.3 3-2.5.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.1-4.1ZM13.9 5c.7-.8 1.1-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4Z"
      />
    </svg>
  )
}

type Store = { key: 'googlePlay' | 'appStore'; overline: string; label: string; Icon: () => React.ReactElement }

const stores: Store[] = [
  { key: 'googlePlay', overline: 'Get it on', label: 'Google Play', Icon: PlayIcon },
  { key: 'appStore', overline: 'Download on the', label: 'App Store', Icon: AppleIcon },
]

export function StoreButtons({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row', className)}>
      {stores.map(({ key, overline, label, Icon }) => {
        const href = appLinks[key]
        const inner = (
          <>
            <Icon />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[11px] font-medium opacity-80">{href ? overline : 'Coming soon on'}</span>
              <span className="text-base font-semibold">{label}</span>
            </span>
          </>
        )
        const base =
          'flex h-14 min-w-48 items-center gap-3 rounded-xl border px-5 transition-colors'
        return href ? (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(base, 'border-foreground bg-foreground text-background hover:bg-primary hover:border-primary')}
          >
            {inner}
          </a>
        ) : (
          <span
            key={key}
            aria-disabled="true"
            className={cn(base, 'cursor-default border-border bg-background text-foreground')}
          >
            {inner}
          </span>
        )
      })}
    </div>
  )
}
