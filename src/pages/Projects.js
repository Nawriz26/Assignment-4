/*
  File: Projects.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-25
  Description: Grid of at least 3 highlighted projects.
*/
const projects = [
  {
    id: 1,
    title: 'Pizza Store Project',
    img: '/assets/projects/p1.jpg',
    role: 'Frontend Developer',
    outcome: 'Built a responsive dashboard with charts and auth.',
  },
  {
    id: 2,
    title: 'Online Grocery Store Project',
    img: '/assets/projects/p2.jpg',
    role: 'Full-Stack Developer',
    outcome: 'Implemented REST API and React UI for task tracking.',
  },
  {
    id: 3,
    title: 'Weather App Project',
    img: '/assets/projects/p3.jpg',
    role: 'Mobile Developer',
    outcome: 'Prototyped a cross-platform app with push notifications.',
  },
];

export default function Projects() {
  return (
    <section>
      <h2>Featured Projects</h2>
      <div className="grid">
        {projects.map(p => (
          <article className="card" key={p.id}>
            <img src={p.img} alt={p.title} />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p><strong>Role:</strong> {p.role}</p>
              <p><strong>Outcome:</strong> {p.outcome}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}



