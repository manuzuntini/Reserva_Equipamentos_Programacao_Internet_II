import api from './http'

export function getToken () {
  return localStorage.getItem('auth_token')
}

export function getCurrentUser () {
  const raw = localStorage.getItem('auth_user')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function isAuthenticated () {
  return Boolean(getToken())
}

function saveAuth ({ token, user }) {
  localStorage.setItem('auth_token', token)
  localStorage.setItem('auth_user', JSON.stringify(user))
  window.dispatchEvent(new Event('auth-changed'))
}

export async function login (email, password) {
  const { data } = await api.post('/auth/login', { email, password })
  saveAuth(data)
  return data
}

export async function register (name, email, password) {
  const { data } = await api.post('/auth/register', { name, email, password })
  saveAuth(data)
  return data
}

export function logout () {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('auth_user')
  window.dispatchEvent(new Event('auth-changed'))
}
