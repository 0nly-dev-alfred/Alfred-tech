export default function About() {
  return (
    <div className="wide">
      <h1>Providing the high-intensity environment where aspiring developers transform into technical leaders.</h1>
      <p className="lead">Alfred Tech Academy is where theory meets the grind. We don't just teach coding—we build software architects.</p>
      <section className="card founder">
        <img src="/founder.png" alt="Adejumo Samuel Ademola" />
        <div>
          <h2>Adejumo Samuel Ademola</h2>
          <h3>Lead Full-Stack Engineer &amp; Technical Consultant</h3>
          <p>Samuel is a specialist in crafting high-performance web systems and scalable digital infrastructure. With a background rooted in <strong>complex system diagnostics</strong>, he approaches software development with a rigorous, logic-first methodology.</p>
          <p><strong>MERN Stack · Backend Architecture · API Integration · Technical Leadership</strong></p>
          <p>He founded Alfred Tech Academy to bridge the gap between amateur coding and professional engineering—giving students the exact practical roadmap he used to master full-stack development while navigating the Nigerian tech landscape.</p>
        </div>
      </section>
      <section className="card">
        <h2>The Ibadan Midnight</h2>
        <p>The academy began with <strong>Samuel</strong> hunched over an HP laptop at 2:00 AM, teaching himself the depths of JavaScript and asynchronous logic amidst the challenges of limited resources.</p>
        <blockquote>"The gap between a student and an expert isn't talent—it's the willingness to stay awake until the code finally turns green."</blockquote>
        <p>Every technical hurdle became a brick in the foundation of Alfred Tech. This is a path forged in grit, designed for those ready to lead the next generation of African engineering.</p>
      </section>
      <section className="card">
        <h2>Engineering, Not Just Coding</h2>
        <p>At Alfred Tech, we believe that understanding <strong>data flow</strong> and <strong>asynchronous logic</strong> is just as important as writing clean syntax. We train our students to be versatile engineers—the kind of developers who can build complex landing pages for industrial services and script advanced automation tools from scratch.</p>
      </section>
      <div className="grid">
        {[['12+', 'Real-World Projects'], ['24/7', 'Technical Support'], ['100%', 'Practical Mastery']].map(([n, t]) =>
          <div className="card center" key={t}><h2>{n}</h2><p>{t}</p></div>)}
      </div>
    </div>
  )
}
