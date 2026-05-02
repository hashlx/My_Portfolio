import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './AboutPage.css';

const personalInfo = [
  { label: 'Birthday', value: 'February 24, 2002' },
  { label: 'Phone',    value: '+94 74 077 4606'   },
  { label: 'Email',    value: 'hashininirupamaofficial@gmail.com' },
  { label: 'From',     value: 'Kalutaraya, Sri Lanka' },
  { label: 'Language', value: 'English, Sinhala'  },
  { label: 'Freelance',value: 'Available'          },
];

const education = [
  {
    degree: 'Bachelor of Science / Information Technology',
    period: '2023 – 2027',
    school: 'School of Computing | BO Campus',
    detail: 'GPA: 3.45 A2',
  },
  {
    degree: 'GCE Advanced Level Examination 2021/2022',
    period: '2021 – 2022',
    school: 'Rallenmad Balika Vidyalaya, Gampaha',
    detail: 'Technology 7 | Information Technology C | Engineering Technology C | Science for Technology B',
  },
];

const experience = [
  {
    role: 'UI/UX Designer – Intern',
    period: '2026',
    company: 'Company Name',
    desc: 'Designing intuitive and user-centered interfaces, creating wireframes and interactive prototypes, and developing visually consistent UI design for web and mobile applications.',
  },
];

const certifications = [
  {
    title: 'Python for Data Science',
    body: 'Gained hands-on expertise with Python, data analysis, and visualization — building the skills that power real-world data-driven decisions.',
    color: '#3b82f6',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate (1Z0-1122-25)',
    body: 'Successfully completed the Oracle Cloud Infrastructure 2025 AI Foundations Associate certification, demonstrating knowledge of AI concepts, tools, and techniques within the Oracle Cloud ecosystem.',
    color: '#f97316',
  },
];

const badges = [
  { label: 'Python',   color: '#3b82f6' },
  { label: 'Oracle',   color: '#f97316' },
  { label: 'AWS',      color: '#f59e0b' },
  { label: 'Azure',    color: '#0ea5e9' },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="ap-wrapper">
        {/* Back button */}
        <div className="ap-back-row container">
          <button className="ap-back-btn" onClick={() => navigate('/')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back to Home
          </button>
        </div>

        {/* ── ABOUT ME ── */}
        <section className="ap-section">
          <div className="container">
            <h2 className="ap-page-title">ABOUT ME</h2>

            <div className="ap-top-grid">
              {/* Left – photo + info */}
              <div className="ap-left">
                <div className="ap-profile">
                  <span className="ap-initials">HN</span>
                  <div className="ap-ring" />
                </div>

                <ul className="ap-info-list">
                  {personalInfo.map((item) => (
                    <li className="ap-info-row" key={item.label}>
                      <span className="ap-dot" />
                      <span className="ap-info-label">{item.label}</span>
                      <span className={`ap-info-value ${item.label === 'Freelance' ? 'available' : ''}`}>
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/Hashini_Nirupama_Resume.pdf"
                  download="Hashini_Nirupama_Resume.pdf"
                  className="ap-resume-btn"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  RESUME
                </a>

                <div className="ap-connect">
                  <p className="ap-connect-label">CONNECT WITH ME</p>
                  <div className="social-icons">
                    <a href="https://www.linkedin.com/in/hashini-nirupama/" target="_blank" rel="noreferrer" className="social-icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
                        <rect x="2" y="9" width="4" height="12"/>
                        <circle cx="4" cy="4" r="2"/>
                      </svg>
                    </a>
                    <a href="https://github.com/hashlx" target="_blank" rel="noreferrer" className="social-icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                      </svg>
                    </a>
                    <a href="https://web.facebook.com/hashini.nirupama.2025" target="_blank" rel="noreferrer" className="social-icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                      </svg>
                    </a>
                    <a href="https://www.instagram.com/hash.lx/" target="_blank" rel="noreferrer" className="social-icon">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="20" rx="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right – bio */}
              <div className="ap-right">
                <p className="ap-greeting">Hey there!</p>
                <h1 className="ap-name">I'm Hashini Nirupama</h1>
                <div className="ap-role-wrap">
                  <span className="ap-role">UI/UX Designer</span>
                </div>
                <p className="ap-bio">
                  I am Hashini Nirupama, an undergraduate pursuing a BSc (Hons) in Information
                  Technology at BO Campus. I have a strong interest in Frontend Development, Web
                  Development, UI/UX Design, Quality Assurance, and Project Management. I enjoy
                  creating intuitive user interfaces, ensuring software quality, and contributing
                  to well-structured and efficient project delivery. I am driven by continuous
                  learning, curiosity, and a passion for innovation in technology.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── EDUCATION & EXPERIENCE ── */}
        <section className="ap-section ap-section-alt">
          <div className="container">
            <div className="ap-two-col">
              {/* Education */}
              <div>
                <h3 className="ap-sub-title">
                  <span className="ap-sub-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                  </span>
                  Education
                </h3>
                <div className="ap-timeline">
                  {education.map((e, i) => (
                    <div className="ap-card" key={i}>
                      <span className="ap-period">{e.period}</span>
                      <h4 className="ap-card-title">{e.degree}</h4>
                      <p className="ap-card-school">{e.school}</p>
                      <p className="ap-card-detail">{e.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="ap-sub-title">
                  <span className="ap-sub-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2"/>
                      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                    </svg>
                  </span>
                  Experience
                </h3>
                <div className="ap-timeline">
                  {experience.map((e, i) => (
                    <div className="ap-card" key={i}>
                      <span className="ap-period">{e.period}</span>
                      <h4 className="ap-card-title">{e.role}</h4>
                      <p className="ap-card-school">{e.company}</p>
                      <p className="ap-card-detail">{e.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS & BADGES ── */}
        <section className="ap-section">
          <div className="container">
            <div className="ap-two-col">
              {/* Certifications */}
              <div>
                <h3 className="ap-sub-title">
                  <span className="ap-sub-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="6"/>
                      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                    </svg>
                  </span>
                  Certifications
                </h3>
                <div className="ap-cert-list">
                  {certifications.map((c, i) => (
                    <div className="ap-cert-card" key={i}>
                      <div className="ap-cert-stripe" style={{ background: c.color }} />
                      <div className="ap-cert-body">
                        <h4 className="ap-cert-title">{c.title}</h4>
                        <p className="ap-cert-desc">{c.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badges */}
              <div>
                <h3 className="ap-sub-title">
                  <span className="ap-sub-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </span>
                  Badges
                </h3>
                <div className="ap-badges-grid">
                  {badges.map((b, i) => (
                    <div className="ap-badge-card" key={i}>
                      <div className="ap-badge-icon" style={{ background: b.color }}>
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <circle cx="12" cy="8" r="6"/>
                          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                        </svg>
                      </div>
                      <span className="ap-badge-label">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="ap-footer">
          <p>© 2026 Hashini Nirupama. All Rights Reserved.</p>
        </footer>
      </div>
    </>
  );
}
