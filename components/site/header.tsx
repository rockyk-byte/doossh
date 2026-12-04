'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from '@/components/site/logo'
import { mainNav } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const businessActive = pathname.startsWith('/for-businesses') || pathname.startsWith('/list-your-business')

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-background/90 backdrop-blur-md transition-[box-shadow,border-color] duration-300',
        scrolled ? 'border-b border-border shadow-[0_8px_30px_-20px_rgba(20,41,29,0.35)]' : 'border-b border-transparent',
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors',
                      active ? 'text-primary' : 'text-foreground/75 hover:bg-muted hover:text-foreground',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand transition-all duration-300',
                        active ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/for-businesses"
            aria-current={businessActive ? 'page' : undefined}
            className={cn(
              'flex h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors',
              businessActive ? 'bg-mint text-primary' : 'text-foreground hover:bg-muted',
            )}
          >
            For Businesses
          </Link>
          <Link
            href="/#download"
            className="group flex h-11 items-center gap-2 rounded-full bg-primary pl-5 pr-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground"
          >
            Download App
            <span className="grid size-7 place-items-center rounded-full bg-brand text-foreground transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="grid size-11 place-items-center rounded-full border border-border text-foreground lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex flex-col gap-8 py-8">
          <ul className="flex flex-col">
            {mainNav.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.label} className="border-b border-border">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between py-4 font-display text-2xl font-semibold',
                      active ? 'text-primary' : 'text-foreground',
                    )}
                  >
                    {item.label}
                    {active && <span aria-hidden="true" className="size-2 rounded-full bg-brand" />}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="flex flex-col gap-3">
            <Link
              href="/#download"
              className="flex h-12 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground"
            >
              Download App
            </Link>
            <Link
              href="/for-businesses"
              className="flex h-12 items-center justify-center rounded-full border border-border text-base font-semibold text-foreground"
            >
              For Businesses
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
