import React from 'react';
import { Globe, MapPin, FileText, Grid, Cpu, Radio } from 'lucide-react';
import Github from '../../icons/Github';

const CyberpunkDigitalGrid = ({ userData, projects }) => {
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
        setStatus({ type: 'success', text: '✔ Connection secure. Digital grid packets successfully routed.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Signal rejected by grid router.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Bypassing pipeline failed: Grid gateway timed out.' });
    } finally {
      setLoading(false);
    }
  };

  // Digital Grid Styles (Electric Cyan & Neon Purple Theme)
  const styles = {
    container: {
      background: '#04060f',
      color: '#06b6d4',
      minHeight: '100vh',
      fontFamily: '"Share Tech Mono", monospace, "Courier New", Courier',
      padding: '120px 24px 80px 24px',
      position: 'relative',
      overflow: 'hidden',
    },
    // Floating glowing background grid
    gridBg: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        linear-gradient(to right, rgba(6, 182, 212, 0.08) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(6, 182, 212, 0.08) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px',
      pointerEvents: 'none',
      zIndex: 1,
    },
    wrapper: {
      maxWidth: '900px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5,
    },
    header: {
      border: '1px solid #06b6d4',
      background: 'rgba(4, 6, 15, 0.9)',
      padding: '32px',
      borderRadius: '8px',
      boxShadow: '0 0 25px rgba(6, 182, 212, 0.15), inset 0 0 15px rgba(6, 182, 212, 0.1)',
      marginBottom: '40px',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '11px',
      fontWeight: 'bold',
      color: '#a855f7', // Electric Purple
      border: '1px solid #a855f7',
      background: 'rgba(168, 85, 247, 0.05)',
      padding: '4px 12px',
      borderRadius: '20px',
      marginBottom: '20px',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
    },
    title: {
      fontSize: 'clamp(28px, 5vw, 48px)',
      fontWeight: 900,
      color: '#ffffff',
      margin: '0 0 16px 0',
      textShadow: '0 0 15px #06b6d4, 0 0 30px #a855f7',
      textTransform: 'uppercase',
    },
    tagline: {
      fontSize: '16px',
      color: '#cbd5e1',
      lineHeight: 1.5,
      margin: '0 0 28px 0',
    },
    metaRow: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      alignItems: 'center',
      borderTop: '1px dashed rgba(6, 182, 212, 0.25)',
      paddingTop: '20px',
    },
    btnGrid: {
      background: '#06b6d4',
      color: '#04060f',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '4px',
      fontWeight: 'bold',
      fontSize: '12px',
      textTransform: 'uppercase',
      textDecoration: 'none',
      boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
    },
    btnSec: {
      border: '1px solid #a855f7',
      background: 'transparent',
      color: '#a855f7',
      padding: '10px 20px',
      borderRadius: '4px',
      fontWeight: 'bold',
      fontSize: '12px',
      textTransform: 'uppercase',
      textDecoration: 'none',
      boxShadow: '0 0 10px rgba(168, 85, 247, 0.2)',
    },
    // Grid Segment Cards
    section: {
      border: '1px solid rgba(6, 182, 212, 0.3)',
      background: 'rgba(4, 6, 15, 0.85)',
      padding: '32px',
      borderRadius: '8px',
      marginBottom: '40px',
      boxShadow: '0 0 20px rgba(6, 182, 212, 0.05)',
    },
    secTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#a855f7',
      borderBottom: '1px solid rgba(168, 85, 247, 0.3)',
      paddingBottom: '10px',
      marginBottom: '24px',
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    bioText: {
      fontSize: '15px',
      lineHeight: 1.6,
      color: '#cbd5e1',
      margin: 0,
    },
    // Skills grids
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
    },
    skillCard: {
      border: '1px solid rgba(6, 182, 212, 0.2)',
      background: 'rgba(6, 182, 212, 0.01)',
      borderRadius: '6px',
      padding: '24px',
      transition: 'all 0.2s ease',
    },
    skillTitle: {
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#ffffff',
      marginBottom: '16px',
      textTransform: 'uppercase',
    },
    tagList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
      padding: 0,
      margin: 0,
      listStyle: 'none',
    },
    tagPill: {
      fontSize: '11px',
      border: '1px solid rgba(6, 182, 212, 0.3)',
      color: '#06b6d4',
      padding: '3px 8px',
      borderRadius: '2px',
      background: 'rgba(6, 182, 212, 0.03)',
    },
    // Featured grid project cards
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '20px',
    },
    projectCard: {
      border: '1px solid rgba(6, 182, 212, 0.25)',
      background: '#04060f',
      borderRadius: '8px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 12px rgba(6, 182, 212, 0.02)',
    },
    projImgBox: {
      height: '160px',
      background: 'rgba(168, 85, 247, 0.05)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: '1px solid rgba(6, 182, 212, 0.2)',
      position: 'relative',
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'hue-rotate(180deg) brightness(95%) contrast(120%)',
    },
    projInfoBlock: {
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      flex: 1,
    },
    projTitle: {
      fontSize: '17px',
      fontWeight: 'bold',
      margin: 0,
      color: '#ffffff',
      textTransform: 'uppercase',
    },
    projBody: {
      fontSize: '13px',
      color: '#94a3b8',
      lineHeight: 1.5,
      margin: 0,
    },
    projLinks: {
      display: 'flex',
      gap: '14px',
      marginTop: 'auto',
      paddingTop: '10px',
    },
    projLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '12px',
      fontWeight: 'bold',
      color: '#06b6d4',
      textDecoration: 'none',
    },
    // Form elements
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '12px',
      textTransform: 'uppercase',
      color: '#cbd5e1',
      marginBottom: '6px',
    },
    input: {
      width: '100%',
      padding: '12px',
      borderRadius: '4px',
      border: '1px solid rgba(6, 182, 212, 0.3)',
      background: '#04060f',
      color: '#ffffff',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: '#06b6d4',
      color: '#04060f',
      border: 'none',
      padding: '14px',
      borderRadius: '4px',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '14px',
      textTransform: 'uppercase',
      boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
    },
    footer: {
      borderTop: '1px solid rgba(6, 182, 212, 0.25)',
      paddingTop: '32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
      color: '#64748b',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.gridBg}></div>

      {/* Grid Hover Accents */}
      <style>{`
        .digital-grid-card {
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease !important;
        }
        .digital-grid-card:hover {
          transform: translateY(-2px);
          border-color: #06b6d4 !important;
          box-shadow: 0 8px 24px rgba(6, 182, 212, 0.15) !important;
        }
        input:focus, textarea:focus {
          border-color: #a855f7 !important;
          box-shadow: 0 0 10px rgba(168, 85, 247, 0.3) !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* HEADER */}
        <header style={styles.header}>
          <div style={styles.badge}>
            <Radio size={12} style={{ marginRight: '4px' }} />
            <span>GRID_NODE_ONLINE</span>
          </div>
          <h1 style={styles.title}>{name || 'GRID_DEVELOPER'}</h1>
          <p style={styles.tagline}>{tagline || 'Building glowing visual perspectives, interactive grids, and responsive network applications.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnGrid}>
                <FileText size={14} />
                <span>SPECIFICATIONS_LOG.BIN</span>
              </a>
            )}
            <a href="#dispatch" style={styles.btnSec}>DIAL_GATEWAY</a>
            {location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#cbd5e1', marginLeft: '12px' }}>
                <MapPin size={14} />
                <span>GRID: {location}</span>
              </div>
            )}
          </div>
        </header>

        {/* PROFILE MEMORY DECRYPT */}
        <section style={styles.section}>
          <div style={styles.secTitle}>
            <Grid size={16} />
            <span>// PROFILE_SECTOR_ALLOCATION</span>
          </div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'start', flexWrap: 'wrap' }}>
            {profileImage && (
              <div style={{ width: '120px', height: '120px', border: '1px solid #06b6d4', padding: '4px', background: 'rgba(6, 182, 212, 0.05)', flexShrink: 0 }}>
                <img 
                  src={profileImage} 
                  alt={name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'hue-rotate(180deg) contrast(120%)'
                  }} 
                />
              </div>
            )}
            <p style={styles.bioText}>{bio || 'System architecture specialist operating on cybernetic endpoints.'}</p>
          </div>
        </section>

        {/* CAPABILITIES STACK */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.secTitle}>
              <Cpu size={16} />
              <span>// DEPLOYED_CAPABILITY_REGISTERS</span>
            </div>
            <div style={styles.skillsGrid}>
              {skills.map((skill, index) => (
                <div key={index} style={styles.skillCard} className="digital-grid-card">
                  <h4 style={styles.skillTitle}>{skill.category}</h4>
                  <ul style={styles.tagList}>
                    {skill.tags.map((tag, tIdx) => (
                      <li key={tIdx} style={styles.tagPill}>{tag}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GRID ACTIVE WORK INDEX */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.secTitle}>
              <Grid size={16} />
              <span>// VERIFIED_SHIPPED_APPLICATIONS</span>
            </div>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div key={proj._id} style={styles.projectCard} className="digital-grid-card">
                  <div style={styles.projImgBox}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#06b6d4', fontFamily: 'monospace' }}>[DATA_LINK_RECORDS]</span>
                    )}
                  </div>
                  
                  <div style={styles.projInfoBlock}>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <p style={styles.projBody}>{proj.description}</p>
                    
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div style={styles.tagList}>
                        {proj.techStack.map((tech, i) => (
                          <span key={i} style={{ ...styles.tagPill, fontSize: '10px' }}>{tech}</span>
                        ))}
                      </div>
                    )}
                    
                    <div style={styles.projLinks}>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          <Github size={13} />
                          <span>Codebase</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          <Globe size={13} />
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

        {/* INTRUSION TRANSMISSION PORTAL */}
        <section id="dispatch" style={styles.section}>
          <div style={styles.secTitle}>
            <Grid size={16} />
            <span>// DISPATCH_GRID_CONNECTION</span>
          </div>
          {status.text && (
            <div style={{
              padding: '12px 14px',
              borderRadius: '4px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#06b6d4' : '#a855f7'}`,
              color: status.type === 'success' ? '#06b6d4' : '#a855f7',
              fontFamily: 'monospace',
              background: status.type === 'success' ? 'rgba(6, 182, 212, 0.05)' : 'rgba(168, 85, 247, 0.05)',
            }}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Sender Identifier (Name)</label>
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
              <label style={styles.label}>Payload Payload (Message)</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'Routing Packets...' : 'Publish Gateway Payload'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Grid'}. Distributed data telemetry nodes.</span>
          <span style={{ 
            background: 'rgba(6, 182, 212, 0.03)', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            border: '1px solid rgba(6, 182, 212, 0.1)',
            fontSize: '11px',
            fontWeight: 'bold',
          }}>
            👁️ GRID_READS: {userData.views || 0} SECTOR_TRAFFIC
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CyberpunkDigitalGrid;
