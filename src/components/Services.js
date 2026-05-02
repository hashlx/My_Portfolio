import './Services.css';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <circle cx="12" cy="10" r="3"/>
        <path d="M7 21v-1a5 5 0 0 1 10 0v1"/>
      </svg>
    ),
    title: 'UI/UX Design',
    desc: 'Crafting clean, user-friendly interfaces and meaningful digital experiences. Prioritizing clarity, accessibility, and empathy-driven design to build products that feel effortless to use.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: 'Front-End Development',
    desc: 'Building responsive, high-performance interfaces using modern technologies. I focus on clean code, semantic structure, and component-centric functionality to deliver seamless digital experiences.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ),
    title: 'QA Engineering',
    desc: 'Ensuring product quality through detailed testing, careful validation, and continuous improvement. I focus on reliability and user satisfaction to deliver software that performs flawlessly.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="16" rx="2"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
        <line x1="8" y1="14" x2="10" y2="14"/>
        <line x1="14" y1="14" x2="16" y2="14"/>
      </svg>
    ),
    title: 'Project Management',
    desc: 'Leading projects from planning to delivery with clear communication, strong coordination, and a focus on results. I ensure every team stays aligned, goals are clear, and projects are achieved efficiently.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    title: 'App Designing',
    desc: 'Designing intuitive mobile app interfaces that focus on clarity, usability, and visual consistency. I create seamless user journeys that keep users engaged and make every interaction enjoyable to use.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: 'Web Development',
    desc: 'Building user-friendly websites with clean layouts, smooth interactions, and modern web technologies. I focus on performance, accessibility, and responsive design to create impactful digital experiences.',
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">SERVICES</h2>
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <div className="service-icon">{s.icon}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
