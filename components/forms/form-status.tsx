import { CheckCircle2, CircleAlert, Info } from 'lucide-react'
import type { SubmitResult } from '@/lib/forms'

export function FormStatus({ result, successText }: { result: SubmitResult | null; successText: string }) {
  if (!result) return null

  if (result.status === 'success') {
    return (
      <div role="status" className="flex gap-3 rounded-xl bg-mint p-4 text-sm leading-relaxed text-foreground">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <p>{successText}</p>
      </div>
    )
  }

  if (result.status === 'not-configured') {
    return (
      <div role="status" className="flex gap-3 rounded-xl border border-border bg-muted p-4 text-sm leading-relaxed text-foreground">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <p>
          Your details are complete, but online submission is not connected yet, so nothing has been sent. Please try
          again later.
        </p>
      </div>
    )
  }

  return (
    <div role="alert" className="flex gap-3 rounded-xl border border-destructive/30 bg-background p-4 text-sm text-destructive">
      <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p>{result.message}</p>
    </div>
  )
}
