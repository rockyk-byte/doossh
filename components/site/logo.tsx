import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
  /** dark = charcoal d·ssh for light bg; light = white d·ssh for dark bg */
  variant?: 'dark' | 'light'
}

export function Logo({ className, variant = 'dark' }: LogoProps) {
  const src = variant === 'light' ? '/logo/doossh-logo-on-dark.png' : '/logo/doossh-logo-dark.png'

  return (
    <Link
      href="/"
      aria-label="DOOSSH home"
      className={cn(
        'group inline-flex items-center rounded-md transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]',
        className,
      )}
    >
      <Image
        src={src}
        alt="doossh"
        width={861}
        height={308}
        priority={variant === 'dark'}
        sizes="(min-width: 768px) 148px, 128px"
        className="h-9 w-auto transition-opacity duration-300 group-hover:opacity-95 md:h-10"
      />
    </Link>
  )
}
