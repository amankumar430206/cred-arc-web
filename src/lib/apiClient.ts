import { useAuthStore } from '@/store/auth'

interface ApiOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  auth?: boolean
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function apiClient<T = unknown>(
  path: string,
  { body, auth = false, headers, ...opts }: ApiOptions = {}
): Promise<T> {
  const mergedHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string> ?? {}),
  }

  if (auth) {
    const token = useAuthStore.getState().token
    if (token) mergedHeaders['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(path, {
    ...opts,
    headers: mergedHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const json = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new ApiError(res.status, json?.error ?? json?.message ?? 'Request failed')
  }

  return json as T
}

export { ApiError }
