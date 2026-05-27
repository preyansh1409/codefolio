import React from 'react';
import { Globe, MapPin, FileText } from 'lucide-react';
import Github from '../../icons/Github';

const MinimalLinear = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: 'Inquiry successfully transmitted to Linear queue.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Failed to sync with routing gateway.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Connection timed out: Pipeline offline.' });
    } finally {
      setLoading(false);
    }
  };

  // Linear.app Design System Tokens
  const styles = {
    container: {
      background: isDarkMode ? '#0b0c10' : '#f4f5f6',
      color: isDarkMode ? '#f7f8fa' : '#121318',
      minHeight: '100vh',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      padding: '120px 24px 80px 24px',
      transition: 'background 0.3s ease',
    },
    wrapper: {
      maxWidth: '900px',
      margin: '0 auto',
    },
    hero: {
      marginBottom: '80px',
      position: 'relative',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '11px',
      fontWeight: 500,
      background: isDarkMode ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
      color: isDarkMode ? '#b4b9c1' : '#6b7280',
      border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)'}`,
      padding: '5px 12px',
      borderRadius: '20px',
      marginBottom: '24px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.01)',
    },
    title: {
      fontSize: 'clamp(34px, 5vw, 52px)',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
      margin: '0 0 20px 0',
      color: isDarkMode ? '#f7f8fa' : '#121318',
    },
    subtitle: {
      fontSize: '18px',
      color: isDarkMode ? '#9499a1' : '#4b5563',
      lineHeight: 1.5,
      maxWidth: '640px',
      margin: '0 0 32px 0',
    },
    metaRow: {
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    btnLinear: {
      background: isDarkMode ? 'linear-gradient(180deg, #5e6ad2 0%, #4b55c4 100%)' : '#4b55c4',
      color: '#ffffff',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '8px',
      fontWeight: 500,
      fontSize: '14px',
      textDecoration: 'none',
      cursor: 'pointer',
      boxShadow: isDarkMode ? '0 4px 20px rgba(94, 106, 210, 0.2)' : '0 4px 20px rgba(75, 85, 196, 0.15)',
    },
    btnSec: {
      border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.08)'}`,
      background: isDarkMode ? 'rgba(255, 255, 255, 0.01)' : '#ffffff',
      color: isDarkMode ? '#b4b9c1' : '#6b7280',
      padding: '10px 20px',
      borderRadius: '8px',
      fontWeight: 500,
      fontSize: '14px',
      textDecoration: 'none',
    },
    section: {
      paddingTop: '48px',
      borderTop: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.04)'}`,
      marginBottom: '64px',
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: isDarkMode ? '#9499a1' : '#6b7280',
      marginBottom: '32px',
    },
    desc: {
      fontSize: '16px',
      lineHeight: 1.6,
      color: isDarkMode ? '#b4b9c1' : '#374151',
      margin: '0 0 24px 0',
      maxWidth: '720px',
    },
    toolsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
    },
    toolCard: {
      border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)'}`,
      padding: '24px',
      borderRadius: '12px',
      background: isDarkMode ? 'rgba(255, 255, 255, 0.01)' : '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.01)',
    },
    toolCat: {
      fontSize: '14px',
      fontWeight: 600,
      margin: '0 0 16px 0',
      color: isDarkMode ? '#f7f8fa' : '#121318',
    },
    toolList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
      padding: 0,
      margin: 0,
      listStyle: 'none',
    },
    toolTag: {
      fontSize: '11px',
      background: isDarkMode ? 'rgba(255, 255, 255, 0.03)' : '#f3f4f6',
      color: isDarkMode ? '#b4b9c1' : '#4b5563',
      padding: '4px 8px',
      borderRadius: '4px',
      border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)'}`,
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
      gap: '20px',
    },
    projectCard: {
      border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)'}`,
      borderRadius: '12px',
      background: isDarkMode ? 'rgba(255, 255, 255, 0.01)' : '#ffffff',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      position: 'relative',
      overflow: 'hidden',
    },
    projTitle: {
      fontSize: '16px',
      fontWeight: 600,
      margin: 0,
      color: isDarkMode ? '#f7f8fa' : '#121318',
    },
    projBody: {
      fontSize: '13px',
      color: isDarkMode ? '#9499a1' : '#4b5563',
      lineHeight: 1.5,
      margin: 0,
    },
    projLinks: {
      display: 'flex',
      gap: '16px',
      marginTop: 'auto',
      paddingTop: '12px',
    },
    projLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '12px',
      fontWeight: 500,
      color: '#5e6ad2',
      textDecoration: 'none',
    },
    formGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      fontWeight: 600,
      color: isDarkMode ? '#9499a1' : '#4b5563',
      marginBottom: '8px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    input: {
      width: '100%',
      padding: '12px',
      borderRadius: '6px',
      border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.08)'}`,
      background: isDarkMode ? 'rgba(255, 255, 255, 0.01)' : '#ffffff',
      color: isDarkMode ? '#f7f8fa' : '#121318',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: 'linear-gradient(180deg, #5e6ad2 0%, #4b55c4 100%)',
      color: '#ffffff',
      border: 'none',
      padding: '14px',
      borderRadius: '6px',
      fontWeight: 500,
      cursor: 'pointer',
      marginTop: '12px',
    },
    footer: {
      borderTop: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.04)'}`,
      paddingTop: '32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
      color: isDarkMode ? '#9499a1' : '#6b7280',
    },
  };

  return (
    <div style={styles.container}>
      
      {/* LINEAR-STYLE SMOOTH CARDS HOVER TRANSITIONS */}
      <style>{`
        .linear-smooth-card {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.25s !important;
        }
        .linear-smooth-card:hover {
          transform: translateY(-2px);
          border-color: ${isDarkMode ? 'rgba(94, 106, 210, 0.3)' : 'rgba(75, 85, 196, 0.2)'} !important;
          box-shadow: ${isDarkMode ? '0 10px 30px rgba(94, 106, 210, 0.04)' : '0 10px 30px rgba(75, 85, 196, 0.04)'} !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* HERO SECTION */}
        <header style={styles.hero}>
          {profileImage && (
            <img 
              src={profileImage} 
              alt={name} 
              style={{ 
                width: '56px', 
                height: '56px', 
                borderRadius: '50%', 
                objectFit: 'cover', 
                border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0,0,0,0.05)'}`,
                marginBottom: '20px'
              }} 
            />
          )}
          <div style={styles.badge}>
            <MapPin size={12} style={{ marginRight: '6px' }} />
            <span>{location || 'Remote'}</span>
          </div>
          <h1 style={styles.title}>{name || 'Linear Dev'}</h1>
          <p style={styles.subtitle}>{tagline || 'Linear-focused modular systems engineering.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnLinear}>
                <FileText size={14} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
                <span>Download Resume</span>
              </a>
            )}
            <a href="#contact" style={styles.btnSec}>Inquire Project</a>
          </div>
        </header>

        {/* BIO SECTION */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>Overview</div>
          <p style={styles.desc}>{bio || 'System engineering and layout configurations.'}</p>
        </section>

        {/* SKILLS SECTION */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>Engine Stack</div>
            <div style={styles.toolsGrid}>
              {skills.map((skill, idx) => (
                <div key={idx} style={styles.toolCard}>
                  <h3 style={styles.toolCat}>{skill.category}</h3>
                  <ul style={styles.toolList}>
                    {skill.tags.map((tag, tIdx) => (
                      <li key={tIdx} style={styles.toolTag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>Active Projects</div>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div 
                  key={proj._id} 
                  style={styles.projectCard}
                  className="linear-smooth-card"
                >
                  <h3 style={styles.projTitle}>{proj.title}</h3>
                  <p style={styles.projBody}>{proj.description}</p>
                  
                  {proj.techStack && proj.techStack.length > 0 && (
                    <div style={styles.toolList}>
                      {proj.techStack.map((tech, i) => (
                        <span key={i} style={{ ...styles.toolTag, fontSize: '10px' }}>{tech}</span>
                      ))}
                    </div>
                  )}
                  
                  <div style={styles.projLinks}>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                        <Github size={13} />
                        <span>Code</span>
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                        <Globe size={13} />
                        <span>Launch</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT FORM */}
        <section id="contact" style={styles.section}>
          <div style={styles.sectionTitle}>Contact</div>
          {status.text && (
            <div style={{
              padding: '14px 18px',
              borderRadius: '6px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#5e6ad2' : '#ef4444'}`,
              color: status.type === 'success' ? '#5e6ad2' : '#ef4444',
              fontFamily: 'monospace'
            }}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Sender Identifier</label>
              <input 
                type="text" 
                required 
                style={styles.input}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Electronic Mail Address</label>
              <input 
                type="email" 
                required 
                style={styles.input}
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Payload message</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'Transmitting...' : 'Dispatch Packet'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Linear'}. Integrated pipeline.</span>
          <span style={{ 
            background: isDarkMode ? 'rgba(255, 255, 255, 0.03)' : '#ffffff', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`,
            fontSize: '11px',
            fontWeight: 600,
          }}>
            👁️ Portfolio viewed {userData.views || 0} times
          </span>
        </footer>

      </div>
    </div>
  );
};

export default MinimalLinear;
