import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { currentUser, updateUser } from '../storage'

export default function Profile() {
  const user = currentUser()
  const [message, setMessage] = useState('')
  if (!user) return <Navigate to="/login" replace />

  function save(e) {
    e.preventDefault()
    updateUser(user.email, Object.fromEntries(new FormData(e.target)))
    setMessage('Profile saved successfully.')
  }

  function changePassword(e) {
    e.preventDefault()
    const { current, next, confirm } = Object.fromEntries(new FormData(e.target))
    if (current !== user.password) return setMessage('Incorrect current password.')
    if (next !== confirm) return setMessage('New passwords do not match.')
    updateUser(user.email, { password: next })
    e.target.reset()
    setMessage('Password updated successfully.')
  }

  return (
    <div className="narrow">
      <h1>Your Profile</h1>
      <p className="lead">{user.email} · {user.course}</p>
      {message && <p className="card center">{message}</p>}
      <form className="card" onSubmit={save}>
        <label>Full Name<input name="name" defaultValue={user.name} required /></label>
        <label>Phone Number<input name="phone" type="tel" defaultValue={user.phone} /></label>
        <label>Location<input name="location" defaultValue={user.location} /></label>
        <label>Bio<textarea name="bio" defaultValue={user.bio} /></label>
        <button className="btn">Save Profile</button>
        <p className="center"><Link to="/dashboard">Go to Dashboard</Link></p>
      </form>
      <form className="card" onSubmit={changePassword}>
        <h2>Change Password</h2>
        <label>Current Password<input name="current" type="password" required /></label>
        <label>New Password<input name="next" type="password" minLength="6" required /></label>
        <label>Confirm New Password<input name="confirm" type="password" minLength="6" required /></label>
        <button className="btn">Update Password</button>
      </form>
    </div>
  )
}
