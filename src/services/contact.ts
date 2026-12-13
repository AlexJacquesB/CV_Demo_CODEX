export const limits = { name: 100, email: 254, subject: 160, message: 5000 }
export type Field = keyof typeof limits
export const fields = Object.keys(limits) as Field[]
export function validate(field: Field, value: string) {
  if (!value.trim()) return 'required'
  if (value.length > limits[field]) return 'length'
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'invalid'
}
export async function send(endpoint: string, body: FormData) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
      signal: AbortSignal.timeout(20000),
    })
    if (response.status === 429) return 'limited'
    return response.ok ? 'accepted' : 'rejected'
  } catch {
    return 'failed'
  }
}
