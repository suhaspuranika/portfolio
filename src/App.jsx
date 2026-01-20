import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'certifications', 'publications']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo" onClick={() => scrollToSection('home')}>
            SP
          </div>
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
            <span className={isMobileMenuOpen ? 'open' : ''}></span>
          </button>
          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }} className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }} className={activeSection === 'about' ? 'active' : ''}>About</a></li>
            <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills') }} className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
            <li><a href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience') }} className={activeSection === 'experience' ? 'active' : ''}>Experience</a></li>
            <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
            <li><a href="#education" onClick={(e) => { e.preventDefault(); scrollToSection('education') }} className={activeSection === 'education' ? 'active' : ''}>Education</a></li>
            <li><a href="#certifications" onClick={(e) => { e.preventDefault(); scrollToSection('certifications') }} className={activeSection === 'certifications' ? 'active' : ''}>Certifications</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-name">SUHASA PURANIKA K</h1>
            <p className="hero-title">Python-focused Cloud Engineer</p>
            <p className="hero-subtitle">Developing, deploying, and optimizing cloud-based applications</p>
            <div className="hero-contact">
              <a href="mailto:suhaspuranik003@gmail.com" className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span className="contact-text">suhaspuranik003@gmail.com</span>
              </a>
              <a href="tel:+916361452859" className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span className="contact-text">+91 6361452859</span>
              </a>
              <span className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="contact-text">Udupi, Karnataka, India</span>
              </span>
            </div>
            <div className="hero-social">
              <a href="https://github.com/suhaspuranik" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
              <a href="https://www.linkedin.com/in/suhaspuranik003" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Portfolio</a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">Summary</h2>
          <div className="about-content">
            <p className="about-text">
              Python-focused Cloud Engineer with <strong>1+ year</strong> of professional experience in developing, 
              deploying, and optimizing cloud-based applications. Strong background in Python, AI model integration, 
              Agentic AI concepts, and PyTorch, with hands-on exposure to <strong>GCP</strong> and <strong>Azure</strong> environments. 
              Experienced in API development, automation, DevOps practices, and secure cloud operations. 
              <strong> Published researcher</strong> in AI-driven language detection systems.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3 className="skill-category-title">Programming & AI</h3>
              <div className="skill-tags">
                <span className="skill-tag">Python</span>
                <span className="skill-tag">PyTorch</span>
                <span className="skill-tag">scikit-learn</span>
                <span className="skill-tag">Agentic AI</span>
                <span className="skill-tag">Machine Learning</span>
                <span className="skill-tag">Data Processing</span>
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Cloud & DevOps</h3>
              <div className="skill-tags">
                <span className="skill-tag">Google Cloud Platform</span>
                <span className="skill-tag">Microsoft Azure</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">Kubernetes</span>
                <span className="skill-tag">CI/CD</span>
                <span className="skill-tag">Terraform</span>
                <span className="skill-tag">Ansible</span>
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Backend & Tools</h3>
              <div className="skill-tags">
                <span className="skill-tag">FastAPI</span>
                <span className="skill-tag">Flask</span>
                <span className="skill-tag">Django</span>
                <span className="skill-tag">REST APIs</span>
                <span className="skill-tag">Microservices</span>
                <span className="skill-tag">Git</span>
                <span className="skill-tag">GitHub</span>
                <span className="skill-tag">Linux</span>
                <span className="skill-tag">Windows</span>
              </div>
            </div>
            <div className="skill-category">
              <h3 className="skill-category-title">Monitoring & Security</h3>
              <div className="skill-tags">
                <span className="skill-tag">Cloud Monitoring</span>
                <span className="skill-tag">Performance Optimization</span>
                <span className="skill-tag">Secure Coding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title">Professional Experience</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">Python Developer</h3>
                  <span className="timeline-company">Data Prowess Pvt Ltd</span>
                  <span className="timeline-date">March 2025 – Present</span>
                </div>
                <ul className="timeline-list">
                  <li>Designed and deployed cloud-ready Python APIs using Django for real-time data processing.</li>
                  <li>Automated backend workflows using Python, reducing manual effort by <strong>30%</strong>.</li>
                  <li>Integrated machine learning model outputs into production services.</li>
                  <li>Collaborated with cross-functional teams to support cloud deployments and scalability.</li>
                  <li>Applied Git-based CI workflows, reducing deployment issues by <strong>20%</strong>.</li>
                  <li>Ensured adherence to cloud security and SDLC best practices.</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">Full Stack Developer</h3>
                  <span className="timeline-company">Protriden Technologies</span>
                  <span className="timeline-date">Jan 2025 – Feb 2025</span>
                </div>
                <ul className="timeline-list">
                  <li>Built scalable React and Node.js features.</li>
                  <li>Improved API response time by <strong>30%</strong> through optimization and caching.</li>
                  <li>Supported deployment processes and documented configurations for smoother cloud operations.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-header">
                <h3 className="project-title">Indian Language Detection Through Audio</h3>
                <div className="project-tech">
                  <span className="tech-badge">Python</span>
                  <span className="tech-badge">PyTorch</span>
                  <span className="tech-badge">Flask</span>
                </div>
              </div>
              <p className="project-description">
                Developed an AI-driven system to detect 10 Indian languages from speech. Implemented 
                feature extraction using librosa and ML/DL models. Designed APIs to deploy AI predictions 
                as cloud-consumable services. Applied Agentic AI principles for automated decision workflows.
              </p>
              <div className="project-highlight">
                <strong>Published research</strong> at an IEEE Conference (Feb 2025).
              </div>
            </div>
            <div className="project-card">
              <div className="project-header">
                <h3 className="project-title">Travel Tally</h3>
                <div className="project-tech">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">Node.js</span>
                  <span className="tech-badge">MongoDB</span>
                </div>
              </div>
              <p className="project-description">
                Built a collaborative travel planning platform for <strong>50+ users</strong>. Developed secure 
                REST APIs and improved frontend performance with optimized rendering and caching strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="education-grid">
            <div className="education-card">
              <h3 className="education-degree">Master of Computer Applications</h3>
              <p className="education-institution">NMAMIT - Nitte</p>
              <p className="education-period">August 2023 – May 2025</p>
              <p className="education-cgpa">CGPA: <strong>9.05</strong></p>
            </div>
            <div className="education-card">
              <h3 className="education-degree">Bachelor of Computer Applications</h3>
              <p className="education-institution">BCK - Kundapura</p>
              <p className="education-period">August 2020 – May 2023</p>
              <p className="education-cgpa">CGPA: <strong>8.78</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <div className="certifications-grid">
            <div className="cert-card">
              <h3 className="cert-title">Data Science</h3>
              <p className="cert-provider">Acmegrade</p>
            </div>
            <div className="cert-card">
              <h3 className="cert-title">Cyber Security</h3>
              <p className="cert-provider">Coursera</p>
            </div>
            <div className="cert-card">
              <h3 className="cert-title">Amazon EC2</h3>
              <p className="cert-provider">Udemy</p>
            </div>
          </div>
      </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="section">
        <div className="container">
          <h2 className="section-title">Publication</h2>
          <div className="publication-card">
            <div className="publication-content">
              <h3 className="publication-title">
                A Multimodal Method for Detecting Language through Speech in Ten Indian Languages
              </h3>
              <p className="publication-venue">IEEE Conference, February 7, 2025</p>
              <p className="publication-description">
                Published research paper on AI-driven language detection systems using multimodal approaches.
        </p>
      </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p className="footer-declaration">
              <strong>Declaration:</strong> I hereby state that the above information is true to the best of my 
              knowledge and I take full responsibility for its accuracy.
            </p>
            <p className="footer-copyright">
              © {new Date().getFullYear()} Suhasa Puranika K. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
