import React from 'react';
import { Globe, MapPin, FileText } from 'lucide-react';
import Github from '../icons/Github';
import './MinimalLayout.css';

const MinimalLayout = ({ userData, projects, isDarkMode }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills } = userData;

  const [visitorName, setVisitorName] = React.useState('');
  const [visitorEmail, setVisitorEmail] = React.useState('');
  const [visitorMessage, setVisitorMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState({ type: '', text: '' });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('http://localhost:5000/api/auth/portfolio/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: userData.username,
          name: visitorName,
          email: visitorEmail,
          message: visitorMessage,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', text: 'Message successfully routed and delivered to the developer!' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Failed to dispatch email inquiry.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network connection lost: Unable to reach mail router.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`minimal-layout ${isDarkMode ? 'dark-mode' : ''}`}>
      <div className="minimal-container">
        
        {/* HERO HEADER */}
        <header className="minimal-hero">
          {profileImage && (
            <img 
              src={profileImage} 
              alt={`${name} portrait`} 
              className="minimal-avatar-frame"
            />
          )}
          <h1 className="minimal-name">{name || 'Developer Name'}</h1>
          <p className="minimal-tagline">{tagline || 'Software Engineer'}</p>
          
          {location && (
            <div className="minimal-location">
              <MapPin size={14} />
              <span>{location}</span>
            </div>
          )}

          <p className="minimal-bio">{bio || 'Welcome to my portfolio.'}</p>

          {resumeUrl && (
            <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn-minimal-resume">
              <FileText size={16} />
              <span>View Resume / CV</span>
            </a>
          )}
        </header>

        {/* SKILLS SECTION */}
        {skills && (skills.frontend?.length > 0 || skills.backend?.length > 0 || skills.database?.length > 0 || skills.devops?.length > 0) && (
          <section className="minimal-section">
            <h2 className="minimal-section-title">Core Skills</h2>
            <div className="minimal-skills-grid">
              
              {skills.frontend && skills.frontend.length > 0 && (
                <div className="minimal-skill-group">
                  <h4>Frontend</h4>
                  <ul>
                    {skills.frontend.map((item, i) => (
                      <li key={i}>
                        <span className="minimal-skill-dot"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {skills.backend && skills.backend.length > 0 && (
                <div className="minimal-skill-group">
                  <h4>Backend</h4>
                  <ul>
                    {skills.backend.map((item, i) => (
                      <li key={i}>
                        <span className="minimal-skill-dot"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {skills.database && skills.database.length > 0 && (
                <div className="minimal-skill-group">
                  <h4>Database</h4>
                  <ul>
                    {skills.database.map((item, i) => (
                      <li key={i}>
                        <span className="minimal-skill-dot"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {skills.devops && skills.devops.length > 0 && (
                <div className="minimal-skill-group">
                  <h4>DevOps</h4>
                  <ul>
                    {skills.devops.map((item, i) => (
                      <li key={i}>
                        <span className="minimal-skill-dot"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PROJECTS SECTION */}
        <section className="minimal-section">
          <h2 className="minimal-section-title">Selected Works</h2>
          {projects && projects.length > 0 ? (
            <div className="minimal-projects-list">
              {projects.map((proj) => (
                <div key={proj._id} className="minimal-project-item">
                  <div className="minimal-project-image-box">
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} className="minimal-project-img" />
                    ) : (
                      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#f0f0f0', color: '#888', fontSize: '13px' }}>
                        No Screenshot
                      </div>
                    )}
                  </div>

                  <div className="minimal-project-body">
                    <h3 className="minimal-project-title">{proj.title}</h3>
                    <p className="minimal-project-desc">{proj.description}</p>
                    
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div className="minimal-project-tags">
                        {proj.techStack.map((tech, i) => (
                          <span key={i} className="minimal-project-tag">{tech}</span>
                        ))}
                      </div>
                    )}

                    <div className="minimal-project-links">
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="minimal-project-link">
                          <Github size={14} />
                          <span>Code Repository</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="minimal-project-link">
                          <Globe size={14} />
                          <span>Live Preview</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              padding: '40px 20px', 
              textAlign: 'center', 
              border: '1px dashed #e5e7eb', 
              borderRadius: '8px',
              color: '#9ca3af',
              fontSize: '13px',
              background: '#fafafa'
            }}>
              No projects showcased yet. Check back soon!
            </div>
          )}
        </section>

        {/* CONTACT INQUIRY SECTION */}
        <section className="minimal-section" style={{ borderTop: '1px solid #eaeaea', paddingTop: '40px', marginTop: '60px' }}>
          <h2 className="minimal-section-title">Get In Touch</h2>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px', lineHeight: 1.6 }}>
            Have a question, project proposal, or career opportunity? Leave a message below. Your inquiry will be forwarded securely.
          </p>

          {status.text && (
            <div 
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '20px',
                fontSize: '13px',
                fontWeight: 600,
                background: status.type === 'success' ? '#f0fdf4' : '#fef2f2',
                border: status.type === 'success' ? '1px solid #bbf7d0' : '1px solid #fecaca',
                color: status.type === 'success' ? '#15803d' : '#b91c1c',
              }}
            >
              {status.text}
            </div>
          )}

          <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#444', fontWeight: 700 }} htmlFor="visitorName">Your Name</label>
              <input
                id="visitorName"
                type="text"
                required
                style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px', fontFamily: 'inherit' }}
                placeholder="John Doe"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#444', fontWeight: 700 }} htmlFor="visitorEmail">Your Email Address</label>
              <input
                id="visitorEmail"
                type="email"
                required
                style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px', fontFamily: 'inherit' }}
                placeholder="john@example.com"
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#444', fontWeight: 700 }} htmlFor="visitorMessage">Message Details</label>
              <textarea
                id="visitorMessage"
                required
                rows={4}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '13px', fontFamily: 'inherit', resize: 'vertical' }}
                placeholder="Let's build something epic together..."
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                alignSelf: 'flex-start',
                background: '#111',
                color: '#fff',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                fontWeight: 700,
                fontSize: '13px',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'opacity 0.2s',
              }}
            >
            {loading ? 'Routing Inquiry...' : 'Send Message'}
            </button>
          </form>
        </section>

        {/* FOOTER & VIEWS COUNTER */}
        <footer style={{
          marginTop: '80px',
          borderTop: '1px solid #eaeaea',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: '#888',
          fontSize: '12px'
        }}>
          <span>© {new Date().getFullYear()} {name || 'Developer'}. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f5f5f5', padding: '4px 10px', borderRadius: '4px', border: '1px solid #eee', fontWeight: 600, color: '#4b5563' }}>
            <span>👁️ Portfolio viewed {userData.views || 0} times</span>
          </span>
        </footer>
      </div>
    </div>
  );
};

export default MinimalLayout;
