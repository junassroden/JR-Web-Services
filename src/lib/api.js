import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api'

const TOKEN_KEY = 'jr_admin_token'

export const tokenStore = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
}

export const api = axios.create({
  baseURL: API_URL,
  headers: { Accept: 'application/json' },
  timeout: 15000,
})

// Attach the admin token (if any) to every request.
api.interceptors.request.use((config) => {
  const token = tokenStore.get()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Small in-memory cache so several sections can share one request.
const cache = new Map()

export function getCached(url) {
  if (!cache.has(url)) {
    const request = api
      .get(url)
      .then((res) => res.data.data)
      .catch((err) => {
        cache.delete(url) // allow a retry later
        throw err
      })
    cache.set(url, request)
  }
  return cache.get(url)
}

/** Turn an axios error into a short, friendly message. */
export function errorMessage(err, fallback = 'Something went wrong. Please try again.') {
  if (!err?.response) return 'Cannot reach the server. Please check your connection and try again.'
  return err.response.data?.message ?? fallback
}
