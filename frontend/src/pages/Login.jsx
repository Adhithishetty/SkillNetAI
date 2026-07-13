import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'

export default function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.detail || 'Login failed')
      }

      sessionStorage.setItem(
  "skillnet_auth",
  JSON.stringify({
    token: data.access_token,
    username: data.user.username,
    id: data.user.id
  })
)

localStorage.setItem('token', data.access_token)

// expires after 15 minutes
localStorage.setItem(
  'tokenExpiry',
  Date.now() + 15 * 60 * 1000
)

navigate('/app/dashboard')

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-6 py-8 relative overflow-hidden font-body">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-white rounded-full blur-[120px] opacity-[0.08] -top-24 -right-24 animate-pulse" />
        <div className="absolute w-[400px] h-[400px] bg-white rounded-full blur-[120px] opacity-[0.08] bottom-0 -left-20 animate-pulse" />
      </div>

      {/* Card */}
      <div className="w-full max-w-[420px] bg-red/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 px-10 py-11 relative z-10 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0.15,0.15,0.15,0.15)]">

        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="font-display text-[26px] font-extrabold text-gradient cursor-pointer block mb-6 hover:scale-105 transition"
            onClick={() => navigate('/')}
          >
            SkillNetAI
          </div>

          <h2 className="font-display text-2xl font-extrabold mb-2 text-gray-900">
            Welcome back
          </h2>

          <p className="text-sm text-gray-600">
            Sign in to your account to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">

          <Input
            label="Email address"
            type="email"
            placeholder="you@college.edu"
            value={form.email}
            onChange={handleChange('email')}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange('password')}
            required
          />

          {error && (
            <p className="text-red-500 text-sm -mt-2 animate-pulse">{error}</p>
          )}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            disabled={loading}
            className="hover:scale-[1.02] active:scale-[0.98] transition"
          >
            {loading ? 'Signing In...' : 'Sign In →'}
          </Button>
        </form>

        {/* Footer links */}
        <p className="text-center mt-5 text-[13px] text-gray-600">
          Don't have an account?{' '}
          <span
            onClick={() => navigate('/register')}
            className="text-indigo-600 font-semibold cursor-pointer hover:underline"
          >
            Create one
          </span>
        </p>

        <p className="text-center mt-4">
          <span
            onClick={() => navigate('/')}
            className="text-[13px] text-gray-500 cursor-pointer hover:text-gray-700"
          >
            ← Back to home
          </span>
        </p>

      </div>
    </div>
  )
}