export type SubmitResult = { status: 'success' } | { status: 'not-configured' } | { status: 'error'; message: string }

export async function submitForm(endpoint: string | null, data: Record<string, unknown>): Promise<SubmitResult> {
  if (!endpoint) return { status: 'not-configured' }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) return { status: 'error', message: 'We could not send your details. Please try again.' }
    return { status: 'success' }
  } catch {
    return { status: 'error', message: 'Network error. Check your connection and try again.' }
  }
}

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const phonePattern = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/
