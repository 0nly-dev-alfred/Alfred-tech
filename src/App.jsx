import { Routes, Route, NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { currentUser, signOut } from './storage'
import Home from './pages/Home'
import Courses from './pages/Courses'
import About from './pages/About'
import { Login, CreateAccount } from './pages/Auth'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'


function Navbar() {
  const navigate = useNavigate()
  useLocation() // re-render when the page changes
  const user = currentUser()
  return (
    <nav className="navbar">
      <Link to="/" className="logo">ALFRED TECH<span>ACADEMY</span></Link>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
        {user ? <>
          <NavLink to="/profile">Hi, {user.name.split(' ')[0]}</NavLink>
          <button className="btn-outline" onClick={() => { signOut(); navigate('/login') }}>Logout</button>
        </> : <>
          <NavLink to="/login">Login</NavLink>
          <Link to="/create-account" className="btn small">Create Account</Link>
        </>}
      </div>
    </nav>
  )
}

export default function App() {
  return <>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/profile" element={<Profile />} />
     <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </main>
    <footer>
      <h4>Alfred Tech Academy</h4>
      <p>Building the technical architects of the digital age.</p>
      <p>Ibadan, Nigeria · academy@alfredtech.com</p>
      <p>&copy; 2026 Alfred Tech Academy. All rights reserved.</p>
    </footer>
  </>
}
