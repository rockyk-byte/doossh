'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import type { Faq } from '@/lib/faqs'
import { cn } from '@/lib/utils'

export function FaqAccordion({ items, defaultOpen = 0 }: { items: Faq[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const baseId = useId()

  return (
    <ul className="flex flex-col border-t border-border">
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        const buttonId = `${baseId}-button-${i}`
        return (
          <li
            key={item.q}
            className={cn('border-b border-border transition-colors duration-300', isOpen && 'bg-mint')}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 px-4 py-5 text-left md:px-6"
              >
                <span className="text-pretty font-display text-lg font-medium leading-snug text-foreground">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300',
                    isOpen ? 'rotate-45 border-primary bg-primary text-primary-foreground' : 'border-border text-foreground',
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows] duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-2xl px-4 pb-6 text-pretty leading-relaxed text-muted-foreground md:px-6">{item.a}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
