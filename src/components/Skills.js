import { useEffect, useRef, useState } from 'react';
import './Skills.css';

const skills = [
  { name: 'FIGMA', percent: 95 },
  { name: 'HTML', percent: 90 },
  { name: 'CSS', percent: 90 },
  { name: 'PHOTOSHOP', percent: 85 },
  { name: 'JAVA', percent: 80 },
];

function SkillBar({ name, percent, animate }) {
  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{percent}%</span>
      </div>
      <div className="skill-bar-bg">
        <div
          className="skill-bar-fill"
          style={{ width: animate ? `${percent}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <h2 className="section-title">MY SKILLS</h2>
        <div className="skills-intro">
          <p className="skills-headline">Here you'll find all the tech skills I've developed so far</p>
          <p className="skills-sub">
            From front-end technologies like HTML5, CSS3, and React.js to back-end stacks such as
            Node.js, Express, and MongoDB. With a passion for learning, I consistently explore new
            trends and frameworks to stay aligned with the latest advancements in web development.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((s, i) => (
            <SkillBar key={s.name} {...s} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  );
}
