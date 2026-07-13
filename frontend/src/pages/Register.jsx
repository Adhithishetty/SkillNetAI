

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    username: '',
    email: '',
    college: '',
    skills: '',
    experience: '',
    password: '',
    confirm: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [otp, setOtp] = useState('')
  const [emailVerified, setEmailVerified] = useState(false)

  const handleChange = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value })

  const sendOtp = async () => {
  try {
    const res = await fetch('http://localhost:8000/send-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: form.email
      })
    })
  
    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.detail)
    }

    alert('OTP sent successfully')
  } catch (err) {
    alert(err.message)
  }
}
  const verifyOtp = async () => {
  try {
    const res = await fetch('http://localhost:8000/verify-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: form.email,
        otp: otp
      })
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.detail)
    }

    setEmailVerified(true)
    alert('Email verified successfully')
  } catch (err) {
    alert(err.message)
  }
}
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    if (!emailVerified) {
      setError('Please verify your email first')
      return
    }
    setLoading(true)

    try {
      const res = await fetch('http://localhost:8000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          college: form.college,
          skills: form.skills,
          experience: parseInt(form.experience)
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.detail || 'Signup failed')
      }

      // 🔥 Optional: Auto-login after signup
      const loginRes = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        })
      })

      const loginData = await loginRes.json()

      if (loginRes.ok) {
        localStorage.setItem('token', loginData.access_token)
        navigate('/app/dashboard')
      } else {
        navigate('/login')
      }

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-6 py-8 relative overflow-hidden font-body text-white">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-primary rounded-full blur-[100px] opacity-[0.08] -top-24 -right-24" />
        <div className="absolute w-[400px] h-[400px] bg-secondary rounded-full blur-[100px] opacity-[0.08] bottom-0 -left-20" />
      </div>

    <div className="w-full max-w-[420px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-10 py-11 relative z-10 shadow-xl">

        <div className="text-center mb-8">
          <div
            className="font-display text-[26px] font-extrabold text-gradient cursor-pointer block mb-6"
            onClick={() => navigate('/')}
          >
            SkillNetAI
          </div>
          <h2 className="... text-text-primary">
          <p className="text-sm text-text-secondary"></p>
            Create your account
          </h2>
          <h2 className="font-display text-2xl font-extrabold mb-2 text-white"></h2>
            Join thousands of student builders
          
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">

          <Input
            label="Full Name"
            type="text"
            value={form.username}
            onChange={handleChange('username')}
            required
          />

          <Input
            label="College / University"
            type="text"
            value={form.college}
            onChange={handleChange('college')}
            required
          />

          <Input
            label="Institutional Email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            required
          />
          <button
  type="button"
  onClick={sendOtp}
  disabled={emailVerified}
  className="bg-white/20 border border-white/30 rounded-lg py-2 disabled:opacity-50"
>
  {emailVerified ? "Verified ✅" : "Send OTP"}
</button>

<Input
  label="Enter OTP"
  type="text"
  value={otp}
  onChange={(e) => setOtp(e.target.value)}
/>

<button
  type="button"
  onClick={verifyOtp}
  className="bg-green-500 rounded-lg py-2"
>
  Verify OTP
</button>

{emailVerified && (
  <p className="text-green-400 text-sm">
    Email Verified ✅
  </p>
)}
        
          <Input
            label="Skills (comma separated)"
            type="text"
            placeholder="React, Python, AI"
            value={form.skills}
            onChange={handleChange('skills')}
            required
          />

          <Input
            label="Experience (years)"
            type="number"
            value={form.experience}
            onChange={handleChange('experience')}
            required
          />

          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={handleChange('password')}
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            value={form.confirm}
            onChange={handleChange('confirm')}
            required
          />

          {error && (
            <p className="text-red-500 text-sm -mt-2">{error}</p>
          )}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            disabled={loading}
          >
            {loading ? 'Creating...' : '🚀 Create Account'}
          </Button>
        </form>

        <p className="text-center mt-5 text-[13px] text-white/60">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-primary font-semibold cursor-pointer hover:underline"
          >
            Sign in
          </span>
        </p>

      </div>
    </div>
  )
}
