import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Plannex',
    desc: 'Plannex is an advanced Event Planning Management System designed to simplify the entire event lifecycle. From scheduling and vendor coordination to budget tracking and guest management, Plannex provides all the tools needed to plan, organize, and execute events smoothly and efficiently.',
  },
  {
    id: 2,
    title: 'Plannex',
    desc: 'Plannex is an advanced Event Planning Management System designed to simplify the entire event lifecycle. From scheduling and vendor coordination to budget tracking and guest management, Plannex provides all the tools needed to plan, organize, and execute events smoothly and efficiently.',
  },
  {
    id: 3,
    title: 'Plannex',
    desc: 'Plannex is an advanced Event Planning Management System designed to simplify the entire event lifecycle. From scheduling and vendor coordination to budget tracking and guest management, Plannex provides all the tools needed to plan, organize, and execute events smoothly and efficiently.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">PROJECTS</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.id}>
              <div className="project-image">
                <div className="project-image-placeholder" />
              </div>
              <div className="project-info">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <button className="project-arrow" aria-label="View project">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <button className="btn-accent">View More</button>
        </div>
      </div>
    </section>
  );
}
