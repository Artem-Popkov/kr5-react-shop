import { useEffect, useState } from 'react'

export function useProductRequest(loadProducts) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const data = await loadProducts(signal)
        if (!signal.aborted) setResult({ loadProducts, attempt, data, error: null })
      } catch (error) {
        if (!signal.aborted) setResult({ loadProducts, attempt, data: null, error })
      }
    }

    load()
    return () => controller.abort()
  }, [loadProducts, attempt])

  const current = result?.loadProducts === loadProducts && result.attempt === attempt
  return {
    data: current ? result.data : null,
    error: current ? result.error : null,
    isLoading: !current,
    retry: () => setAttempt((previous) => previous + 1),
  }
}
