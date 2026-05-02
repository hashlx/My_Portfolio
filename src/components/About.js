import { useNavigate } from 'react-router-dom';
import './About.css';

export default function About() {
  const navigate = useNavigate();

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">ABOUT ME</h2>

        <div className="about-grid">
          {/* Left – Photo */}
          <div className="about-left">
            <div className="profile-photo">
              <span className="profile-initials">HN</span>
              <div className="profile-ring" />
            </div>
          </div>

          {/* Right – Bio */}
          <div className="about-right">
            <p className="about-greeting">Hey there!</p>
            <h3 className="about-name">I'm Hashini Nirupama</h3>
            <div className="about-role-wrap">
              <span className="about-role">UI/UX Designer</span>
            </div>

            <p className="about-bio">
              I am Hashini Nirupama, an undergraduate pursuing a BSc (Hons) in Information Technology
              at BO Campus. I have a strong interest in Frontend Development, Web Development, UI/UX
              Design, Quality Assurance, and Project Management. I enjoy creating intuitive user
              interfaces, ensuring software quality, and contributing to well-structured and efficient
              project delivery. I am driven by continuous learning, curiosity, and a passion for
              innovation in technology.
            </p>

            <div className="about-quick-info">
              <div className="quick-info-item">
                <span className="qi-label">Name</span>
                <span className="qi-value">Hashini Nirupama</span>
              </div>
              <div className="quick-info-item">
                <span className="qi-label">Email</span>
                <span className="qi-value">hashininirupamaofficial@gmail.com</span>
              </div>
              <div className="quick-info-item">
                <span className="qi-label">From</span>
                <span className="qi-value">Katunayake, Sri Lanka</span>
              </div>
              <div className="quick-info-item">
                <span className="qi-label">Freelance</span>
                <span className="qi-value available">Available</span>
              </div>
            </div>

            <div className="about-actions">
              <a
                href="/Hashini_Nirupama_Resume.pdf"
                download="Hashini_Nirupama_Resume.pdf"
                className="resume-dl-btn"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                RESUME
              </a>

              <button className="view-more-btn" onClick={() => navigate('/about')}>
                View More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
