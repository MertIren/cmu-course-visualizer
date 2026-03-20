const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? '/api'

export async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`)
  if (!res.ok) throw new Error(`API ${res.status} ${res.statusText}: ${path}`)
  return res.json() as Promise<T>
}
