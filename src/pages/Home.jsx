import { useState } from 'react'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import { getUsers, saveUsers } from '../storage'
import { tracks } from './Courses'

export default function Home() {
  const [status, setStatus] = useState('idle')
  const [email, setEmail] = useState('')

  async function register(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    const name = data.name.trim(), address = data.email.trim()
    setStatus('sending')
    try {
      await emailjs.send('service_xpgoy1a', 'template_vzoj55a',
        { user_name: name, user_email: address, course_track: data.course },
        { publicKey: 'ogzWuNiymzaYa_-Es' })
      const users = getUsers()
      if (!users.some(u => u.email === address)) saveUsers([...users, { name, email: address, course: data.course }])
      setEmail(address)
      setStatus('done')
    } catch {
      setStatus('idle')
      alert('Submission failed. Please check your network.')
    }
  }

  return (
    <div className="narrow">
      <h1>Level Up Your Tech Skills</h1>
      <p className="lead">Join our comprehensive engineering and leadership boot camps.</p>
      {status === 'done' ? (
        <div className="card center">
          <h2>Access Granted</h2>
          <p>Check <strong>{email}</strong> for details.</p>
          <Link to="/create-account" className="btn">Create Account</Link>
        </div>
      ) : (
        <form className="card" onSubmit={register}>
          <h2>Course Registration</h2>
          <label>Full Name<input name="name" required /></label>
          <label>Email Address<input name="email" type="email" required /></label>
          <label>Select Track<select name="course">{tracks.map(([t]) => <option key={t}>{t}</option>)}</select></label>
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Secure My Spot'}</button>
        </form>
      )}
    </div>
  )
}
