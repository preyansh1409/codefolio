import React from 'react';
import { Globe, MapPin, FileText } from 'lucide-react';
import Github from '../../icons/Github';

const MinimalVercel = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: 'Alert dispatched directly to developer stream.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Error executing email query.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network lost: Gateway timeout.' });
    } finally {
      setLoading(false);
    }
  };

  // Vercel / Geist Monospace CSS-in-JS Tokens
  const styles = {
    container: {
      background: isDarkMode ? '#000000' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#000000',
      minHeight: '100vh',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '120px 24px 80px 24px',
      transition: 'background-color 0.2s ease',
    },
    wrapper: {
      maxWidth: '960px',
      margin: '0 auto',
    },
    hero: {
      marginBottom: '80px',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '11px',
      fontWeight: 600,
      background: isDarkMode ? '#111111' : '#f3f4f6',
      color: isDarkMode ? '#a3a3a3' : '#4b5563',
      border: `1px solid ${isDarkMode ? '#262626' : '#e5e7eb'}`,
      padding: '6px 14px',
      borderRadius: '50px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '28px',
    },
    title: {
      fontSize: 'clamp(36px, 6vw, 56px)',
      fontWeight: 800,
      letterSpacing: '-0.05em',
      lineHeight: 1.05,
      margin: '0 0 20px 0',
      color: isDarkMode ? '#ffffff' : '#000000',
    },
    subtitle: {
      fontSize: '18px',
      color: isDarkMode ? '#a3a3a3' : '#4b5563',
      lineHeight: 1.5,
      maxWidth: '640px',
      margin: '0 0 36px 0',
      fontWeight: 400,
    },
    metaRow: {
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    btnVercel: {
      background: isDarkMode ? '#ffffff' : '#000000',
      color: isDarkMode ? '#000000' : '#ffffff',
      border: `1px solid ${isDarkMode ? '#ffffff' : '#000000'}`,
      padding: '10px 20px',
      borderRadius: '8px',
      fontWeight: 600,
      fontSize: '14px',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'background 0.15s, color 0.15s',
    },
    btnSec: {
      border: `1px solid ${isDarkMode ? '#262626' : '#e5e7eb'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
      color: isDarkMode ? '#a3a3a3' : '#4b5563',
      padding: '10px 20px',
      borderRadius: '8px',
      fontWeight: 600,
      fontSize: '14px',
      textDecoration: 'none',
      transition: 'border-color 0.15s',
    },
    section: {
      paddingTop: '48px',
      borderTop: `1px solid ${isDarkMode ? '#171717' : '#eaeaea'}`,
      marginBottom: '64px',
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      color: isDarkMode ? '#888' : '#666',
      marginBottom: '32px',
    },
    desc: {
      fontSize: '16px',
      lineHeight: 1.6,
      color: isDarkMode ? '#d4d4d4' : '#374151',
      margin: '0 0 24px 0',
      maxWidth: '720px',
    },
    toolsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
    },
    toolCard: {
      border: `1px solid ${isDarkMode ? '#1c1c1e' : '#e5e7eb'}`,
      padding: '24px',
      borderRadius: '12px',
      background: isDarkMode ? '#0a0a0a' : '#f9fafb',
      boxShadow: '0 2px 8px rgba(0,0,0,0.01)',
    },
    toolCat: {
      fontSize: '15px',
      fontWeight: 700,
      margin: '0 0 16px 0',
      color: isDarkMode ? '#ffffff' : '#000000',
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
      fontFamily: 'monospace',
      background: isDarkMode ? '#171717' : '#f3f4f6',
      color: isDarkMode ? '#a3a3a3' : '#4b5563',
      padding: '4px 8px',
      borderRadius: '4px',
      border: `1px solid ${isDarkMode ? '#262626' : '#e5e7eb'}`,
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
      gap: '24px',
    },
    projectCard: {
      border: `1px solid ${isDarkMode ? '#1c1c1e' : '#e5e7eb'}`,
      borderRadius: '12px',
      background: isDarkMode ? '#0a0a0a' : '#ffffff',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 20px rgba(0,0,0,0.01)',
    },
    projImgBox: {
      height: '200px',
      background: isDarkMode ? '#121212' : '#f3f4f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: `1px solid ${isDarkMode ? '#1c1c1e' : '#e5e7eb'}`,
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    projInfoBlock: {
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      flex: 1,
    },
    projTitle: {
      fontSize: '18px',
      fontWeight: 700,
      margin: 0,
      color: isDarkMode ? '#ffffff' : '#000000',
    },
    projBody: {
      fontSize: '14px',
      color: isDarkMode ? '#a3a3a3' : '#4b5563',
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
      fontSize: '13px',
      fontWeight: 600,
      color: isDarkMode ? '#ffffff' : '#000000',
      textDecoration: 'none',
    },
    formGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      fontWeight: 600,
      color: isDarkMode ? '#a3a3a3' : '#4b5563',
      marginBottom: '8px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    input: {
      width: '100%',
      padding: '14px',
      borderRadius: '8px',
      border: `1px solid ${isDarkMode ? '#262626' : '#cbd5e1'}`,
      background: isDarkMode ? '#0a0a0a' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#000000',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: isDarkMode ? '#ffffff' : '#000000',
      color: isDarkMode ? '#000000' : '#ffffff',
      border: 'none',
      padding: '16px',
      borderRadius: '8px',
      fontWeight: 600,
      cursor: 'pointer',
      marginTop: '12px',
      transition: 'opacity 0.15s',
    },
    footer: {
      borderTop: `1px solid ${isDarkMode ? '#171717' : '#eaeaea'}`,
      paddingTop: '32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
      color: '#666',
    },
  };

  return (
    <div style={styles.container}>
      
      {/* VERCEL SMOOTH CARDS HOVER AND TRANSITION ACCENTS */}
      <style>{`
        .vercel-smooth-card {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.25s !important;
        }
        .vercel-smooth-card:hover {
          transform: translateY(-4px);
          border-color: ${isDarkMode ? '#ffffff' : '#000000'} !important;
          box-shadow: ${isDarkMode ? '0 12px 35px rgba(255,255,255,0.05)' : '0 12px 35px rgba(0,0,0,0.06)'} !important;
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
                width: '64px', 
                height: '64px', 
                borderRadius: '8px', 
                objectFit: 'cover', 
                border: `1px solid ${isDarkMode ? '#262626' : '#e5e7eb'}`,
                marginBottom: '20px'
              }} 
            />
          )}
          <div style={styles.badge}>
            <MapPin size={12} style={{ marginRight: '6px' }} />
            <span>⚡ FULL-STACK ARCHITECT ACTIVE // {location || 'Global'}</span>
          </div>
          <h1 style={styles.title}>{name || 'Geist Developer'}</h1>
          <p style={styles.subtitle}>{tagline || 'Building modular digital endpoints and high-performance server grids.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnVercel}>
                <FileText size={14} style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
                <span>Request Brief / CV</span>
              </a>
            )}
            <a href="#contact" style={styles.btnSec}>Inquire Session</a>
          </div>
        </header>

        {/* BIO SECTION */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>01 // System Parameters</div>
          <p style={styles.desc}>{bio || 'System parameters are configured and active.'}</p>
        </section>

        {/* SKILLS SECTION */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>02 // Engine Stack Categories</div>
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
            <div style={styles.sectionTitle}>03 // Production Implementations</div>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div 
                  key={proj._id} 
                  style={styles.projectCard}
                  className="vercel-smooth-card"
                >
                  <div style={styles.projImgBox}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#666', fontFamily: 'monospace' }}>[no-deployment-preview]</span>
                    )}
                  </div>
                  
                  <div style={styles.projInfoBlock}>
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
                          <Github size={14} />
                          <span>Code</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          <Globe size={14} />
                          <span>Deployment</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT FORM */}
        <section id="contact" style={styles.section}>
          <div style={styles.sectionTitle}>04 // Secure Dispatch Portal</div>
          {status.text && (
            <div style={{
              padding: '14px 18px',
              borderRadius: '6px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#0070f3' : '#ff0000'}`,
              color: status.type === 'success' ? '#0070f3' : '#ff0000',
              fontFamily: 'monospace'
            }}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Identifier (Name)</label>
              <input 
                type="text" 
                required 
                style={styles.input}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Electronic Address (Email)</label>
              <input 
                type="email" 
                required 
                style={styles.input}
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Payload message (Briefing)</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'Dispatched Alerts...' : 'Publish Session Inquiry'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Geist'}. Modular Server Architect.</span>
          <span style={{ 
            background: isDarkMode ? '#111111' : '#f3f4f6', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            border: `1px solid ${isDarkMode ? '#262626' : '#e5e7eb'}`,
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

export default MinimalVercel;
