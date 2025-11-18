/*
  File: About.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-25
  Description: Legal name, headshot, bio, and resume link.
*/
export default function About() {
  return (
    <section>
      <h2>About Me</h2>
      <div className="about">
        <img src="/assets/me.jpg" alt="Your headshot" className="avatar" />
        <div>
          <h3>Nawriz Ibrahim</h3>
          <p>
            I’m a web and mobile developer with a focus on React and Node.js. I enjoy building
            performant, accessible interfaces and learning new tools.
          </p>
          <a className="btn" href="/assets/resume.pdf" target="_blank" rel="noreferrer">
            View Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
