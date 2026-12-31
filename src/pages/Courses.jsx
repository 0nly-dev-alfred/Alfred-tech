import { Link } from 'react-router-dom'

export const tracks = [
  ['Front-End Engineering', 'Learn HTML5, CSS3, JavaScript (ES6+), and React. Build responsive, modern websites from scratch.'],
  ['Back-End Architecture', 'Master Node.js, Express, and Databases (MongoDB/SQL). Build the engines that power the web.'],
  ['UI/UX Design Strategy', 'Design stunning interfaces using Figma. Understand user psychology and wireframing techniques.'],
  ['Full-Stack Mastery', 'The complete blueprint. Combine Front-End and Back-End skills to build and deploy complex web apps.'],
  ['Project Management', 'Learn Agile, Scrum, and leadership skills to manage high-performing tech teams effectively.'],
]

export default function Courses() {
  return (
    <div className="wide">
      <h1>Our Training Tracks</h1>
      <p className="lead">Master the most in-demand skills in the tech ecosystem.</p>
      <div className="grid">
        {tracks.map(([title, text]) => (
          <div className="card" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            <Link to="/">Enroll Now →</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
