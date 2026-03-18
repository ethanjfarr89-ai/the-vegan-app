import { useState } from 'react'
import type { VeganizeResponse } from '../types/index'

export function useVeganize() {
  const [result, setResult] = useState<VeganizeResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const veganize = async (title: string, ingredients: string, instructions?: string) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch('/api/veganize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, ingredients, instructions }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || `Request failed (${res.status})`)
      }

      const data: VeganizeResponse = await res.json()
      setResult(data)
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    setResult(null)
    setError(null)
  }

  return { result, loading, error, veganize, clear }
}
