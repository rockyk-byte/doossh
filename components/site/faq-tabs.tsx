'use client'

import { useState } from 'react'
import { FaqAccordion } from '@/components/site/faq-accordion'
import type { Faq } from '@/lib/faqs'
import { cn } from '@/lib/utils'

export function FaqTabs({ groups }: { groups: { label: string; items: Faq[] }[] }) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="FAQ categories" className="flex flex-wrap gap-2">
        {groups.map((g, i) => (
          <button
            key={g.label}
            role="tab"
            type="button"
            id={`faq-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`faq-tabpanel-${i}`}
            onClick={() => setActive(i)}
            className={cn(
              'h-10 rounded-full border px-5 text-sm font-semibold transition-colors',
              active === i
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-foreground hover:border-primary hover:text-primary',
            )}
          >
            {g.label}
          </button>
        ))}
      </div>
      {groups.map((g, i) => (
        <div
          key={g.label}
          role="tabpanel"
          id={`faq-tabpanel-${i}`}
          aria-labelledby={`faq-tab-${i}`}
          hidden={active !== i}
        >
          <FaqAccordion items={g.items} />
        </div>
      ))}
    </div>
  )
}
