const API_BASE = 'http://localhost:8000'

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })

  if (res.status === 401) {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  return res.json()
}
