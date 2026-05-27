import React from 'react';
import { MapPin } from 'lucide-react';

const MinimalMonochrome = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: 'MESSAGE ROUTED TO BLACK AND WHITE ARCHIVE.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'GATEWAY DENIED SUBMISSION.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'CONNECTION ERROR: SYSTEM OFFLINE.' });
    } finally {
      setLoading(false);
    }
  };

  // Strictly monochrome styling tokens (absolutely zero color, only black, white, and grays)
  const styles = {
    container: {
      background: isDarkMode ? '#000000' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#000000',
      minHeight: '100vh',
      fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
      padding: '140px 24px 80px 24px',
      transition: 'background-color 0.2s ease',
      letterSpacing: '-0.02em',
    },
    wrapper: {
      maxWidth: '840px',
      margin: '0 auto',
    },
    hero: {
      marginBottom: '100px',
    },
    tag: {
      fontSize: '11px',
      fontWeight: 700,
      color: isDarkMode ? '#888888' : '#777777',
      textTransform: 'uppercase',
      letterSpacing: '0.2em',
      marginBottom: '20px',
      display: 'block',
    },
    title: {
      fontSize: 'clamp(36px, 6vw, 64px)',
      fontWeight: 800,
      lineHeight: 1.05,
      letterSpacing: '-0.04em',
      margin: '0 0 24px 0',
      color: isDarkMode ? '#ffffff' : '#000000',
    },
    tagline: {
      fontSize: '20px',
      color: isDarkMode ? '#888888' : '#555555',
      lineHeight: 1.4,
      maxWidth: '680px',
      margin: '0 0 36px 0',
      fontWeight: 300,
    },
    metaRow: {
      display: 'flex',
      gap: '24px',
      alignItems: 'center',
      flexWrap: 'wrap',
      paddingTop: '24px',
      borderTop: `0.5px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      color: isDarkMode ? '#888888' : '#666666',
    },
    btnMono: {
      background: isDarkMode ? '#ffffff' : '#000000',
      color: isDarkMode ? '#000000' : '#ffffff',
      border: `1px solid ${isDarkMode ? '#ffffff' : '#000000'}`,
      padding: '12px 24px',
      borderRadius: '0px', // Strict square borders
      fontWeight: 600,
      fontSize: '13px',
      textTransform: 'uppercase',
      textDecoration: 'none',
      letterSpacing: '0.1em',
    },
    section: {
      paddingTop: '64px',
      borderTop: `0.5px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
      marginBottom: '80px',
    },
    sectionTitle: {
      fontSize: '11px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.25em',
      color: isDarkMode ? '#888888' : '#777777',
      marginBottom: '32px',
    },
    bioText: {
      fontSize: '18px',
      lineHeight: 1.6,
      color: isDarkMode ? '#cccccc' : '#333333',
      margin: 0,
      fontWeight: 300,
      maxWidth: '740px',
    },
    skillsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '40px',
    },
    skillBox: {
      borderLeft: `1px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
      paddingLeft: '24px',
    },
    skillCategory: {
      fontSize: '14px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      marginBottom: '16px',
      color: isDarkMode ? '#ffffff' : '#000000',
    },
    list: {
      padding: 0,
      margin: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    listItem: {
      fontSize: '14px',
      color: isDarkMode ? '#888888' : '#666666',
    },
    projectsStack: {
      display: 'flex',
      flexDirection: 'column',
      gap: '48px',
    },
    projectRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 180px',
      gap: '40px',
      alignItems: 'start',
      paddingBottom: '48px',
      borderBottom: `0.5px solid ${isDarkMode ? '#222222' : '#eeeeee'}`,
    },
    projTitle: {
      fontSize: '22px',
      fontWeight: 700,
      margin: '0 0 12px 0',
      color: isDarkMode ? '#ffffff' : '#000000',
    },
    projDesc: {
      fontSize: '15px',
      lineHeight: 1.5,
      color: isDarkMode ? '#888888' : '#555555',
      margin: '0 0 20px 0',
    },
    projTechRow: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
    },
    projTechPill: {
      fontSize: '11px',
      fontFamily: 'monospace',
      border: `1px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
      padding: '2px 8px',
      color: isDarkMode ? '#888888' : '#666666',
    },
    projRight: {
      width: '180px',
      height: '120px',
      border: `1px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
      background: isDarkMode ? '#111111' : '#f9f9f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'grayscale(100%)', // Enforces strict monochrome visual style!
    },
    textLink: {
      fontSize: '13px',
      fontWeight: 600,
      color: isDarkMode ? '#ffffff' : '#000000',
      textDecoration: 'underline',
      textUnderlineOffset: '4px',
      marginRight: '20px',
    },
    formGroup: {
      marginBottom: '28px',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      color: isDarkMode ? '#888888' : '#666666',
      marginBottom: '10px',
    },
    input: {
      width: '100%',
      padding: '16px 0',
      border: 'none',
      borderBottom: `1px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
      background: 'transparent',
      color: isDarkMode ? '#ffffff' : '#000000',
      fontSize: '15px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      background: isDarkMode ? '#ffffff' : '#000000',
      color: isDarkMode ? '#000000' : '#ffffff',
      border: 'none',
      padding: '16px 32px',
      fontWeight: 700,
      fontSize: '13px',
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      cursor: 'pointer',
      marginTop: '20px',
    },
    footer: {
      borderTop: `0.5px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
      paddingTop: '40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '11px',
      color: '#888888',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
    },
  };

  return (
    <div style={styles.container}>
      
      {/* Strict Monochrome hover inputs */}
      <style>{`
        input:focus, textarea:focus {
          border-bottom-color: ${isDarkMode ? '#ffffff' : '#000000'} !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* HERO HEADER */}
        <header style={styles.hero}>
          {profileImage && (
            <img 
              src={profileImage} 
              alt={name} 
              style={{ 
                width: '72px', 
                height: '72px', 
                objectFit: 'cover', 
                filter: 'grayscale(100%)',
                border: `1px solid ${isDarkMode ? '#333333' : '#cccccc'}`,
                marginBottom: '32px'
              }} 
            />
          )}
          <span style={styles.tag}>[MONOCHROME PORTFOLIO SYSTEM]</span>
          <h1 style={styles.title}>{name || 'Mono Architect'}</h1>
          <p style={styles.tagline}>{tagline || 'Editorial-grade systems engineer. Only pure contrast elements.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnMono}>
                REQUEST TECHNICAL DOSSIER
              </a>
            )}
            {location && (
              <div style={styles.metaItem}>
                <MapPin size={14} />
                <span>{location}</span>
              </div>
            )}
          </div>
        </header>

        {/* BIO SECTION */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>01 // STATEMENT</div>
          <p style={styles.bioText}>{bio || 'No colored interference. Direct technical architecture.'}</p>
        </section>

        {/* SKILLS CONTEXT */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>02 // CAPABILITIES</div>
            <div style={styles.skillsContainer}>
              {skills.map((skill, idx) => (
                <div key={idx} style={styles.skillBox}>
                  <h4 style={styles.skillCategory}>{skill.category}</h4>
                  <ul style={styles.list}>
                    {skill.tags.map((tag, tIdx) => (
                      <li key={tIdx} style={styles.listItem}>{tag}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FEATURED WORK */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>03 // CHRONOLOGY</div>
            <div style={styles.projectsStack}>
              {projects.map((proj) => (
                <div key={proj._id} style={styles.projectRow}>
                  <div>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <p style={styles.projDesc}>{proj.description}</p>
                    
                    <div style={{ marginBottom: '20px' }}>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.textLink}>
                          [CODE REPOSITORY]
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.textLink}>
                          [LIVE DEPLOYMENT]
                        </a>
                      )}
                    </div>

                    {proj.techStack && proj.techStack.length > 0 && (
                      <div style={styles.projTechRow}>
                        {proj.techStack.map((tech, i) => (
                          <span key={i} style={styles.projTechPill}>{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div style={styles.projRight}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#888888', fontFamily: 'monospace' }}>[NO_DEPL_IMG]</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECURE CHANNEL */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>04 // TRANSMISSION</div>
          {status.text && (
            <div style={{
              padding: '16px',
              border: `1px solid ${isDarkMode ? '#ffffff' : '#000000'}`,
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.05em',
              marginBottom: '32px',
              fontFamily: 'monospace'
            }}>
              {`>> ${status.text}`}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>SENDER IDENTIFIER</label>
              <input 
                type="text" 
                required 
                style={styles.input}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>SENDER ADDRESS</label>
              <input 
                type="email" 
                required 
                style={styles.input}
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>MESSAGE STREAM</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none', borderBottom: `1px solid ${isDarkMode ? '#333333' : '#cccccc'}` }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'TRANSMITTING...' : 'DISPATCH MESSAGE'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'MONO'}. ALL STACKS MONOCHROMATIC.</span>
          <span>
            [SYS_TRAFFIC: {userData.views || 0} READS]
          </span>
        </footer>

      </div>
    </div>
  );
};

export default MinimalMonochrome;
