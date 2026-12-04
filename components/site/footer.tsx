import Link from 'next/link'
import { Logo } from '@/components/site/logo'
import { StoreButtons } from '@/components/site/store-buttons'
import { footerNav, site, socialLinks } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="container-site grid gap-12 pt-16 pb-10 md:pt-20 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Logo />
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
            {site.tagline} Discover restaurants, events and celebration venues — and the businesses behind them — in
            one place.
          </p>
          {socialLinks.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Social media">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">App Downloads</p>
            <StoreButtons />
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">{group.title}</h2>
              <ul className="flex flex-col gap-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="container-site flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {'© '}
          {new Date().getFullYear()} DOOSSH. All rights reserved.
        </p>
        <p>Food · Nights · Celebrations</p>
      </div>
    </footer>
  )
}
