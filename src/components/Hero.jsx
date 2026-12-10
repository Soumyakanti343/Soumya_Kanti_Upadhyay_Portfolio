import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Code2, UsersRound, FileText, Terminal} from 'lucide-react';

const roles = [
  'Machine Learning Engineer',
  'GenAI Engineer',
  'Competitive Programmer',
  'Web Developer'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Typing Animation
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let delay = deleting ? 45 : 90;

    if (!deleting && displayedRole === currentRole) {
      delay = 1500;
    }

    if (deleting && displayedRole === '') {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!deleting && displayedRole === currentRole) {
        setDeleting(true);
      } 
      else if (deleting && displayedRole === '') {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } 
      else {
        setDisplayedRole(
          deleting
            ? displayedRole.slice(0, -1)
            : currentRole.slice(0, displayedRole.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedRole, deleting, roleIndex]);

  return (
    <section className="hero section" id="home">
      <div className="hero-grid container">

        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            OPEN TO LEARNING & OPPORTUNITIES
          </div>

          <p className="hero-greeting">Hi, I’m</p>

          <h1>
            <span className="hero-name-gradient">Soumya Kanti </span>
            <br />
            <span className="hero-name-gradient">Upadhyay.</span>
          </h1>

          <h2
            className="hero-role"
            aria-label="ML Engineer, GenAI Engineer, Competitive Programmer"
          >
            <span className="hero-role-text" aria-hidden="true">
              {displayedRole}
            </span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </h2>

          <p className="hero-description">
            I’m a Computer Science undergraduate who enjoys building practical AI/ML projects,
            exploring intelligent systems, and solving problems through code.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a
              className="button button-secondary"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={17} /> View resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Soumyakanti343"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={18} /> GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/soumya-kanti-upadhyay-466b272b5/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <UsersRound size={18} /> LinkedIn
            </a>

            <a
              href="https://leetcode.com/u/SoumyaKanti16/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
            >
              <Terminal size={18} /> LeetCode
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="hero-glow"></div>

          <div className="profile-card">
            <div className="profile-top">
              <span>PROFILE</span>
              <span className="profile-live"><i /> AVAILABLE</span>
            </div>

            <div className="profile-image-wrap">
              <img
                src="/images/profile.png"
                alt="Soumya Kanti Upadhyay"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'grid';
                }}
              />
              <div className="profile-fallback">
                SKU<span>AI / ML</span>
              </div>
            </div>

            <div className="profile-card-bottom">
              <div>
                <strong>Soumya Kanti Upadhyay</strong>
                <span>B.Tech CSE · JGEC ’28</span>
              </div>
              <span className="profile-arrow">
                <ArrowUpRight size={20} />
              </span>
            </div>
          </div>

          <div className="float-chip chip-ai">
            <span className="chip-icon">✳</span>
            <div>
              <strong>AI / ML</strong>
              <small>Build · Experiment · Learn</small>
            </div>
          </div>

          <div className="float-chip chip-cp">
            <span className="chip-icon chip-icon-code">&lt;/&gt;</span>
            <div>
              <strong>Competitive Coding</strong>
              <small>LeetCode Guardian</small>
            </div>
          </div>

          <div className="hero-index">
            <span></span>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue">
        <ArrowDown size={15} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}
