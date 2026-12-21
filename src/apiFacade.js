// CIT bruger /api/v1/auth som baseadresse.
// Afvigelse fra klasseøvelsen: Vite vælger API-adressen ved build til DigitalOcean.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:7070'
const BASE_URL = `${API_URL}/api/v1/auth`
const TOKEN_KEY = 'jwtToken'

function saveJwtToken(jwt) {
  if (typeof window !== 'undefined' && jwt) {
    localStorage.setItem(TOKEN_KEY, jwt)
  }
}

function readJwtToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

export async function fetchFromServer(path, { method = 'GET', body } = {}) {
  const token = readJwtToken()

  if (!token) {
    throw new Error('Du skal logge ind først.')
  }

  // CITs hændelser ligger under /api/v1, så vi sender hele API-stien ind.
  const headers = { Authorization: `Bearer ${token}` }
  const options = { method, headers }

  if (body !== undefined) {
  headers['Content-Type'] = 'application/json'
  options.body = JSON.stringify(body)
}

const response = await fetch(`${API_URL}${path}`, options)

  if (!response.ok) {
  const error = await response.json().catch(() => null)
  throw new Error(error?.message ?? `Kaldet fejlede (HTTP ${response.status})`)
}
  // CIT svarer med 204 uden JSON, når en hændelse er slettet.
  if (response.status === 204) return null

  return response.json()
}

export async function login(credentials) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
  const error = await response.json().catch(() => null)
  throw new Error(error?.message ?? 'Email eller password forkert, Prøv igen!')
}

  const data = await response.json()

  // CIT returnerer JWT'et i feltet token.
  const jwt = data.token

  if (!jwt) {
    throw new Error('Serveren returnerede ikke et token.')
  }

  saveJwtToken(jwt)
  return data
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
}

export function loggedIn() {
  return readJwtToken() !== null
}

export async function register(credentials) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.message ?? `Oprettelsen fejlede (HTTP ${response.status})`)
  }
}