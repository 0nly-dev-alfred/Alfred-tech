import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { currentUser } from '../storage'

const tabs = ['Overview', 'My Course', 'Assessment', 'Results', 'Invoice', 'Instructors', 'Certificate']
const modules = [
  ['Module 1 — Foundations', 'Core concepts and environment setup', 'Completed'],
  ['Module 2 — Core Skills', 'Building real-world fundamentals', 'In Progress'],
  ['Module 3 — Intermediate Concepts', 'Deepening your understanding', 'Upcoming'],
  ['Module 4 — Advanced Topics', 'Complex patterns and architecture', 'Upcoming'],
  ['Final Project', 'Build and deploy a full project from scratch', 'Upcoming'],
]
const instructors = [
  ['Adejumo Samuel', 'Lead Full-Stack Engineer', 'Full-Stack Mastery · Back-End Architecture'],
  ['Tunde Fashola', 'Front-End Specialist', 'Front-End Engineering · UI/UX Design'],
  ['Amaka Obi', 'UI/UX Design Lead', 'UI/UX Design Strategy'],
  ['Kunle Adeyemi', 'Project Management Coach', 'Project Management'],
]
const tables = {
  Assessment: [['Title', 'Track', 'Due Date', 'Status'], 'No assessments assigned yet. Check back soon.'],
  Results: [['Assessment', 'Score', 'Grade', 'Date'], 'No results yet. Complete an assessment to see your scores here.'],
  Invoice: [['Description', 'Amount', 'Date', 'Status'], 'No invoices generated yet.'],
}
const alerts = ['HTML & CSS Assessment due soon (Jun 10, 2026)', 'June tuition invoice is unpaid (Jun 1, 2026)', 'Welcome to Alfred Tech Academy!']

function Progress() {
  return (
    <div className="card">
      <h3>Course Progress: 30%</h3>
      <div className="track"><div style={{ width: '30%' }} /></div>
      <p>Complete all 5 modules to unlock your certificate.</p>
    </div>
  )
}

export default function Dashboard() {
  const user = currentUser()
  const [tab, setTab] = useState('Overview')
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(false)
  const [showAlerts, setShowAlerts] = useState(false)
  if (!user) return <Navigate to="/login" replace />

  const matches = query.trim() ? tabs.filter(t => t.toLowerCase().includes(query.trim().toLowerCase())) : []
  const open = (t) => { setTab(t); setQuery('') }
  const details = [['Full Name', user.name], ['Email Address', user.email], ['Phone Number', user.phone], ['Location', user.location], ['Bio', user.bio]]

  return (
    <div className={dark ? 'dash dark' : 'dash'}>
      <div className="toolbar">
        <input placeholder="Search sections..." value={query} onChange={e => setQuery(e.target.value)} />
        <button
  type="button"
  role="switch"
  aria-checked={dark}
  aria-label="Dark mode"
  className="switch"
  onClick={() => setDark(!dark)}
/>
        <button onClick={() => setShowAlerts(!showAlerts)}>Alerts</button>
      </div>
      {matches.map(t => <button className="tab" key={t} onClick={() => open(t)}>{t}</button>)}
      {showAlerts && <div className="card">{alerts.map(a => <p key={a}>{a}</p>)}</div>}

      <div className="tabs">
        {tabs.map(t => <button key={t} className={t === tab ? 'tab active' : 'tab'} onClick={() => open(t)}>{t}</button>)}
        <Link className="tab" to="/profile">Edit Profile</Link>
      </div>

      {tab === 'Overview' && <>
        <div className="card">
          <h2>{user.phone || user.bio ? 'Welcome back' : 'Welcome'}, {user.name.split(' ')[0]}!</h2>
          <p>You are enrolled in the {user.course} track.</p>
          {!(user.phone || user.location || user.bio) && <Link to="/profile">Next step: complete your profile</Link>}
        </div>
        <Progress />
        <div className="card">
          <h3>Profile Details</h3>
          {details.map(([label, value]) => <p key={label}><strong>{label}:</strong> {value || 'Not set'}</p>)}
        </div>
      </>}

      {tab === 'My Course' && <>
        <h2>{user.course}</h2>
        {modules.map(([title, text, state]) =>
          <div className="card" key={title}><h3>{title}</h3><p>{text}</p><strong>{state}</strong></div>)}
      </>}

      {tables[tab] && <div className="card table">
        <table>
          <thead><tr>{tables[tab][0].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody><tr><td colSpan="4">{tables[tab][1]}</td></tr></tbody>
        </table>
      </div>}

      {tab === 'Instructors' && <div className="grid">
        {instructors.map(([name, role, teaches]) =>
          <div className="card" key={name}><h3>{name}</h3><p>{role}</p><p>{teaches}</p></div>)}
      </div>}

      {tab === 'Certificate' && <>
        <div className="card center">
          <h2>Your Certificate of Completion</h2>
          <p>Complete all modules and submit your final project to unlock your certificate.</p>
          <button className="btn" disabled>Locked: Complete Course to Unlock</button>
        </div>
        <Progress />
      </>}
    </div>
  )
}