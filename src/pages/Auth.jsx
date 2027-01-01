import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { getUsers, currentUser, signIn, updateUser } from '../storage'

function PasswordInput(props) {
  const [visible, setVisible] = useState(false)
  return (
    <span className="password">
      <input {...props} type={visible ? 'text' : 'password'} />
      <button type="button" onClick={() => setVisible(!visible)}>
        {visible ? 'Hide' : 'Show'}
      </button>
    </span>
  )
}

export function Login() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  if (currentUser()) return <Navigate to="/dashboard" replace />

  function submit(e) {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    const user = getUsers().find(u => u.email === email.trim() && u.password === password)
    if (!user) return setError('Incorrect email or password. Please try again.')
    signIn(user.email)
    navigate('/dashboard')
  }

  return (
    <div className="narrow">
      <h1>Welcome Back</h1>
      <p className="lead">Log in to access your student portal.</p>
      <form className="card" onSubmit={submit}>
        {error && <p className="error">{error}</p>}
        <label>Email Address<input name="email" type="email" required /></label>
        <label>Password<PasswordInput name="password" required /></label>
        <button className="btn">Login</button>
        <p className="center">Don't have an account? <Link to="/create-account">Create One</Link></p>
      </form>
    </div>
  )
}

function strength(v) {
  const score = [v.length >= 6, v.length >= 8, /[A-Z]/.test(v) && /[a-z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length
  if (!v) return ['', '']
  return score <= 2 ? ['Weak', '#ef4444'] : score === 3 ? ['Fair', '#f97316'] : ['Strong', '#22c55e']
}

export function CreateAccount() {
  const navigate = useNavigate()
  const pending = getUsers().find(u => !u.password)
  const [email, setEmail] = useState(pending?.email || '')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [label, color] = strength(password)

  function submit(e) {
    e.preventDefault()
    const address = email.trim()
    if (password !== new FormData(e.target).get('confirm')) return setError('Passwords do not match.')
    if (!getUsers().some(u => u.email === address)) return setError('Please register for a course with this email first.')
    updateUser(address, { password })
    signIn(address)
    navigate('/profile')
  }

  return (
    <div className="narrow">
      <h1>Setup Your Profile</h1>
      <p className="lead">Create your password to gain portal entry.</p>
      <form className="card" onSubmit={submit}>
        {error && <p className="error">{error}</p>}
        <label>Registered Email Address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Choose Password<PasswordInput minLength="6" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        <p style={{ color }}>{label}</p>
        <label>Confirm Password<PasswordInput name="confirm" minLength="6" required /></label>
        <button className="btn">Complete Setup</button>
        <p className="center">Need to secure a spot first? <Link to="/">Register Here</Link></p>
      </form>
    </div>
  )
}