import { useCallback, useEffect, useState } from 'react'
import { getCached } from '../lib/api'

/**
 * Load data from the API (cached per URL).
 * Returns { data, loading, error, retry }.
 */
export function useApi(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setState((s) => ({ ...s, loading: true, error: null }))
    getCached(url)
      .then((data) => alive && setState({ data, loading: false, error: null }))
      .catch((error) => alive && setState({ data: null, loading: false, error }))
    return () => {
      alive = false
    }
  }, [url, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  return { ...state, retry }
}

export const usePackages = () => useApi('/packages')
export const useProjects = () => useApi('/projects')
export const useFaqs = () => useApi('/faqs')
