import React from 'react';
import { Globe, MapPin, Terminal } from 'lucide-react';
import Github from '../icons/Github';
import './CyberpunkLayout.css';

const CyberpunkLayout = ({ userData, projects }) => {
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
        setStatus({ type: 'success', text: 'INQUIRY SECURELY ROUTED AND DISPATCHED TO THE OPERATOR.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: `ERROR: ${data.message || 'FAILED TO DISPATCH INQUIRY.'}` });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'ERROR: CONNECTION LOSS. MAIL SERVER UNREACHABLE.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cyberpunk-layout">
      <div className="cyberpunk-container">
        
        {/* HERO TERMINAL CONTAINER */}
        <header className="cyberpunk-hero">
          <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '10px', opacity: 0.5, textTransform: 'uppercase' }}>
            [SECURE CONNECTION ESTABLISHED]
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: '12px' }}>
            {profileImage && (
              <img 
                src={profileImage} 
                alt={`${name} avatar`} 
                className="cyberpunk-avatar-frame"
              />
            )}
            
            <h1 className="cyberpunk-name">$ cat developer_identity</h1>
            <h2 className="cyberpunk-name" style={{ color: '#00ffff', textShadow: '0 0 10px rgba(0, 255, 255, 0.4)' }}>
              {name || 'Unknown Operator'}
            </h2>
            
            <p className="cyberpunk-tagline">&gt; TITLE: {tagline || 'SYSTEM DEVELOPER'}</p>
            
            {location && (
              <div className="cyberpunk-location">
                <MapPin size={14} style={{ color: '#ff0055' }} />
                <span>LOC: {location.toUpperCase()}</span>
              </div>
            )}

            <div className="cyberpunk-bio">
              <div style={{ fontSize: '11px', color: '#ff0055', marginBottom: '8px' }}>$ cat bio_summary.txt</div>
              <span>{bio || 'Identity footprint uninitialized. Awaiting developer edits.'}</span>
            </div>

            {resumeUrl && (
              <div>
                <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn-cyber-resume">
                  <Terminal size={14} />
                  <span>&gt; RUN credentials.exe</span>
                </a>
              </div>
            )}
          </div>
        </header>

        {/* SKILLS CONTAINER */}
        {skills && (skills.frontend?.length > 0 || skills.backend?.length > 0 || skills.database?.length > 0 || skills.devops?.length > 0) && (
          <section className="cyberpunk-section">
            <h2 className="cyberpunk-section-title">$ run system_capabilities.sh</h2>
            <div className="cyberpunk-skills-grid">
              
              {skills.frontend && skills.frontend.length > 0 && (
                <div className="cyberpunk-skill-group">
                  <h4>[FRONTEND]</h4>
                  <ul>
                    {skills.frontend.map((item, i) => (
                      <li key={i}>
                        <span className="cyberpunk-skill-bullet">&gt;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {skills.backend && skills.backend.length > 0 && (
                <div className="cyberpunk-skill-group">
                  <h4>[BACKEND]</h4>
                  <ul>
                    {skills.backend.map((item, i) => (
                      <li key={i}>
                        <span className="cyberpunk-skill-bullet">&gt;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {skills.database && skills.database.length > 0 && (
                <div className="cyberpunk-skill-group">
                  <h4>[DATABASE]</h4>
                  <ul>
                    {skills.database.map((item, i) => (
                      <li key={i}>
                        <span className="cyberpunk-skill-bullet">&gt;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {skills.devops && skills.devops.length > 0 && (
                <div className="cyberpunk-skill-group">
                  <h4>[DEVOPS]</h4>
                  <ul>
                    {skills.devops.map((item, i) => (
                      <li key={i}>
                        <span className="cyberpunk-skill-bullet">&gt;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PROJECTS CONTAINER */}
        <section className="cyberpunk-section">
          <h2 className="cyberpunk-section-title">$ ls -la showcase_projects/</h2>
          {projects && projects.length > 0 ? (
            <div className="cyberpunk-projects-grid">
              {projects.map((proj) => (
                <div key={proj._id} className="cyberpunk-project-item">
                  <div className="cyberpunk-project-image-box">
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} className="cyberpunk-project-img" />
                    ) : (
                      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#090d16', color: '#ff0055', fontSize: '12px' }}>
                        [IMAGE OFFLINE]
                      </div>
                    )}
                  </div>

                  <div className="cyberpunk-project-body">
                    <h3 className="cyberpunk-project-title">&gt;&gt; {proj.title}</h3>
                    <p className="cyberpunk-project-desc">{proj.description}</p>
                    
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div className="cyberpunk-project-tags">
                        {proj.techStack.map((tech, i) => (
                          <span key={i} className="cyberpunk-project-tag">{tech.toUpperCase()}</span>
                        ))}
                      </div>
                    )}

                    <div className="cyberpunk-project-links">
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="cyberpunk-project-link">
                          <Github size={14} />
                          <span>SOURCE_CODE</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="cyberpunk-project-link" style={{ color: '#00ff66' }}>
                          <Globe size={14} />
                          <span>LIVE_PREVIEW</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              padding: '30px 20px', 
              textAlign: 'center', 
              border: '1px dashed rgba(255, 0, 85, 0.4)', 
              borderRadius: '8px',
              color: '#ff0055',
              fontSize: '13px',
              fontFamily: 'monospace',
              background: 'rgba(9, 13, 22, 0.6)',
              letterSpacing: '0.05em'
            }}>
              [WARNING: NO SHOWCASE DIRECTORIES RENDERED. STATUS: DEPLOY_IN_PROGRESS]
            </div>
          )}
        </section>

        {/* CONTACT TERMINAL CONTAINER */}
        <section className="cyberpunk-section" style={{ borderTop: '2px dashed rgba(255, 0, 85, 0.3)', paddingTop: '40px', marginTop: '60px' }}>
          <h2 className="cyberpunk-section-title">$ run comm_center.exe</h2>
          
          <div style={{ background: '#090d16', border: '1px solid #ff0055', borderRadius: '8px', padding: '24px', position: 'relative', boxShadow: '0 0 15px rgba(255, 0, 85, 0.15)' }}>
            <div style={{ position: 'absolute', top: '10px', right: '15px', fontSize: '10px', color: '#ff0055', letterSpacing: '0.1em' }}>
              SECURE MESSAGE GATEWAY
            </div>
            
            <p style={{ fontSize: '13px', color: '#8892b0', marginBottom: '24px', lineHeight: 1.6, fontFamily: '"Courier New", monospace' }}>
              &gt;&gt; Establish communication path. Enter visitor coordinates to dispatch direct forward relay.
            </p>

            {status.text && (
              <div 
                style={{
                  padding: '12px 16px',
                  borderRadius: '4px',
                  marginBottom: '20px',
                  fontSize: '12px',
                  fontFamily: '"Courier New", monospace',
                  fontWeight: 700,
                  background: status.type === 'success' ? 'rgba(0, 255, 102, 0.05)' : 'rgba(255, 0, 85, 0.05)',
                  border: status.type === 'success' ? '1px solid #00ff66' : '1px solid #ff0055',
                  color: status.type === 'success' ? '#00ff66' : '#ff0055',
                  textShadow: status.type === 'success' ? '0 0 5px rgba(0, 255, 102, 0.3)' : '0 0 5px rgba(255, 0, 85, 0.3)',
                }}
              >
                {status.text}
              </div>
            )}

            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '500px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#ff0055', fontWeight: 700, fontFamily: '"Courier New", monospace' }} htmlFor="visitorName">IDENT_COORDINATES (Name)</label>
                <input
                  id="visitorName"
                  type="text"
                  required
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', background: '#030712', border: '1px solid rgba(0, 255, 255, 0.3)', color: '#00ffff', fontSize: '13px', fontFamily: '"Courier New", monospace', outline: 'none' }}
                  onFocus={(e) => e.target.style.borderColor = '#00ffff'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(0, 255, 255, 0.3)'}
                  placeholder="OPERATOR NAME"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#ff0055', fontWeight: 700, fontFamily: '"Courier New", monospace' }} htmlFor="visitorEmail">COMMS_ADDR (Email)</label>
                <input
                  id="visitorEmail"
                  type="email"
                  required
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', background: '#030712', border: '1px solid rgba(0, 255, 255, 0.3)', color: '#00ffff', fontSize: '13px', fontFamily: '"Courier New", monospace', outline: 'none' }}
                  onFocus={(e) => e.target.style.borderColor = '#00ffff'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(0, 255, 255, 0.3)'}
                  placeholder="OPERATOR@SMTP.NET"
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#ff0055', fontWeight: 700, fontFamily: '"Courier New", monospace' }} htmlFor="visitorMessage">PAYLOAD_STREAM (Message)</label>
                <textarea
                  id="visitorMessage"
                  required
                  rows={4}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '4px', background: '#030712', border: '1px solid rgba(0, 255, 255, 0.3)', color: '#00ffff', fontSize: '13px', fontFamily: '"Courier New", monospace', outline: 'none', resize: 'vertical' }}
                  onFocus={(e) => e.target.style.borderColor = '#00ffff'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(0, 255, 255, 0.3)'}
                  placeholder="TRANSMIT SECURE DETAILS..."
                  value={visitorMessage}
                  onChange={(e) => setVisitorMessage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  alignSelf: 'flex-start',
                  background: 'transparent',
                  color: '#ff0055',
                  border: '1px solid #ff0055',
                  padding: '12px 24px',
                  borderRadius: '4px',
                  fontWeight: 700,
                  fontSize: '12px',
                  fontFamily: '"Courier New", monospace',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                  boxShadow: '0 0 10px rgba(255, 0, 85, 0.2)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#ff0055';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = '0 0 15px rgba(255, 0, 85, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#ff0055';
                  e.target.style.boxShadow = '0 0 10px rgba(255, 0, 85, 0.2)';
                }}
              >
                {loading ? '[ROUTING INQUIRY...]' : '[SEND MESSAGE]'}
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER & HITS MONITOR */}
        <footer style={{
          marginTop: '80px',
          borderTop: '1px dashed rgba(0, 255, 102, 0.3)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: 'rgba(0, 255, 102, 0.6)',
          fontSize: '11px',
          fontFamily: '"Courier New", monospace',
          letterSpacing: '0.05em'
        }}>
          <span>© SYS_YEAR::{new Date().getFullYear()} // USER::{userData.username?.toUpperCase() || 'ANONYMOUS'}</span>
          <span style={{ border: '1px solid rgba(0, 255, 102, 0.4)', background: 'rgba(0, 255, 102, 0.05)', padding: '4px 12px', color: '#00ff66' }}>
            [SYS_MONITOR:: PORTFOLIO VIEWED {userData.views || 0} TIMES]
          </span>
        </footer>
      </div>
    </div>
  );
};

export default CyberpunkLayout;
