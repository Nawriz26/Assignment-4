/*
  File: Home.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-25
  Description: Landing page with welcome + CTA.
*/
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero">
      <h1>Welcome to My Portfolio</h1>
      <p className="lead">
        I build clean, reliable software. Explore my work, services, and how to contact me.
      </p>
      <div className="cta-row">
        <Link to="/about" className="btn">About Me</Link>
        <Link to="/projects" className="btn btn-secondary">View Projects</Link>
      </div>
      <blockquote className="mission">
        “Mission: to craft user-first applications that solve real problems.”
      </blockquote>
    </section>
  );
}
