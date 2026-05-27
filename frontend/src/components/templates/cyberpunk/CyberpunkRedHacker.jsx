import React from 'react';
import { ShieldAlert, Cpu, Terminal, AlertTriangle, Play, MapPin, FileText } from 'lucide-react';

const CyberpunkRedHacker = ({ userData, projects }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills } = userData;

  const [visitorName, setVisitorName] = React.useState('');
  const [visitorEmail, setVisitorEmail] = React.useState('');
  const [visitorMessage, setVisitorMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState({ type: '', text: '' });
  const [logs, setLogs] = React.useState([
    '>> SYSTEM MONITOR ACTIVE...',
    '>> WARNING: INTRUSION VECTORS DETECTED',
    '>> DECRYPT KEY INJECTED.'
  ]);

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
        setStatus({ type: 'success', text: '>> SECURE DISPATCH COMPLETED. BUFFER TRANSFERRED.' });
        setLogs(prev => [...prev, `>> Packet routing success: 200 OK from ${visitorEmail}`]);
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || '>> DECRYPTION REJECTED.' });
        setLogs(prev => [...prev, '>> Handshake denied by target firewall.']);
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: '>> CORRUPTED STREAM: TRANSMISSION FAILED.' });
      setLogs(prev => [...prev, '>> Stream exception: Secure pipe disrupted.']);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      background: '#050000',
      color: '#ff3333',
      minHeight: '100vh',
      fontFamily: '"Courier New", Courier, monospace',
      padding: '120px 24px 80px 24px',
      position: 'relative',
      overflow: 'hidden',
    },
    // CRT scanline aggressive grid
    scangrid: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.4) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.05), rgba(0, 0, 0, 0.02), rgba(255, 0, 0, 0.05))',
      backgroundSize: '100% 4px, 6px 100%',
      pointerEvents: 'none',
      zIndex: 9999,
    },
    wrapper: {
      maxWidth: '850px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5,
    },
    // Banner warning top
    alertBanner: {
      border: '1px solid #ff3333',
      background: 'rgba(255, 0, 0, 0.05)',
      padding: '16px 24px',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '32px',
      boxShadow: '0 0 15px rgba(255, 51, 51, 0.1)',
    },
    alertText: {
      fontSize: '11px',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      color: '#ff3333',
    },
    header: {
      border: '1px solid #ff3333',
      background: 'rgba(5, 0, 0, 0.9)',
      padding: '32px',
      borderRadius: '4px',
      marginBottom: '32px',
      boxShadow: '0 0 20px rgba(255, 51, 51, 0.1)',
    },
    title: {
      fontSize: 'clamp(28px, 5vw, 44px)',
      fontWeight: 'bold',
      color: '#ffffff',
      textShadow: '0 0 10px #ff3333, 0 0 20px #ff3333',
      margin: '0 0 12px 0',
      textTransform: 'uppercase',
    },
    tagline: {
      fontSize: '15px',
      color: '#ff5555',
      lineHeight: 1.5,
      marginBottom: '24px',
    },
    metaGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '12px',
      fontSize: '13px',
      borderTop: '1px dashed #ff3333',
      paddingTop: '20px',
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    section: {
      border: '1px solid #ff3333',
      background: 'rgba(5, 0, 0, 0.85)',
      padding: '32px',
      borderRadius: '4px',
      marginBottom: '32px',
      boxShadow: '0 0 15px rgba(255, 51, 51, 0.05)',
    },
    secTitle: {
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#ff3333',
      borderBottom: '1px solid #ff3333',
      paddingBottom: '10px',
      marginBottom: '24px',
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    bioText: {
      fontSize: '14px',
      lineHeight: 1.6,
      color: '#ff8888',
      margin: 0,
    },
    // Skills registers
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
    },
    skillCard: {
      border: '1px dashed #ff3333',
      padding: '20px',
      background: 'rgba(255, 0, 0, 0.02)',
    },
    skillTitle: {
      fontSize: '14px',
      fontWeight: 'bold',
      marginBottom: '12px',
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
      border: '1px solid #ff3333',
      padding: '3px 6px',
      color: '#ff5555',
    },
    // Projects aggressive items
    projectsStack: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    projectRow: {
      border: '1px solid #ff3333',
      background: '#080000',
      padding: '24px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: '20px',
      alignItems: 'center',
      boxShadow: 'inset 0 0 10px rgba(255, 0, 0, 0.1)',
    },
    projTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: '0 0 8px 0',
      textTransform: 'uppercase',
    },
    projDesc: {
      fontSize: '13px',
      color: '#ff6666',
      lineHeight: 1.5,
      margin: '0 0 16px 0',
    },
    projLink: {
      fontSize: '12px',
      color: '#ff3333',
      textDecoration: 'underline',
      marginRight: '16px',
      fontWeight: 'bold',
    },
    projRight: {
      width: '120px',
      height: '80px',
      border: '1px solid #ff3333',
      overflow: 'hidden',
      background: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'hue-rotate(330deg) grayscale(10%) contrast(160%)',
    },
    logBox: {
      background: '#0c0000',
      border: '1px solid #ff3333',
      padding: '16px',
      maxHeight: '160px',
      overflowY: 'auto',
      marginBottom: '32px',
      fontSize: '12px',
      lineHeight: 1.4,
    },
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '12px',
      textTransform: 'uppercase',
      marginBottom: '6px',
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #ff3333',
      background: '#050000',
      color: '#ff3333',
      fontSize: '13px',
      fontFamily: 'inherit',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: '#ff3333',
      color: '#000000',
      border: 'none',
      padding: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      textTransform: 'uppercase',
      fontSize: '13px',
    },
    footer: {
      borderTop: '1px solid #ff3333',
      paddingTop: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.scangrid}></div>

      <style>{`
        input:focus, textarea:focus {
          box-shadow: 0 0 10px rgba(255, 51, 51, 0.5) !important;
          border-color: #ff3333 !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* WARNING ALERT BANNER */}
        <div style={styles.alertBanner}>
          <AlertTriangle size={18} style={{ color: '#ff3333' }} />
          <span style={styles.alertText}>CRITICAL LEVEL INTRUSION DETECTED // FIREWALL STATE: OVERRIDDEN</span>
        </div>

        {/* AGGRESSIVE HEADER */}
        <header style={styles.header}>
          <h1 style={styles.title}>{name || 'OVERSEER_RED'}</h1>
          <p style={styles.tagline}>{tagline || 'Offensive engineering, critical networks vulnerability tests, and security breaches.'}</p>
          
          <div style={styles.metaGrid}>
            <div style={styles.metaItem}>
              <Cpu size={14} />
              <span>OVERRIDE: BYPASS_STATUS_TRUE</span>
            </div>
            {location && (
              <div style={styles.metaItem}>
                <MapPin size={14} />
                <span>GRID: {location}</span>
              </div>
            )}
            {resumeUrl && (
              <div style={styles.metaItem}>
                <FileText size={14} />
                <a href={resumeUrl} target="_blank" rel="noreferrer" style={{ color: '#ff3333', textDecoration: 'underline' }}>
                  FETCH_SPECS.EXE
                </a>
              </div>
            )}
          </div>
        </header>

        {/* INTRUSION LOG CONSOLE */}
        <div style={styles.logBox}>
          <div style={{ color: '#ff5555', marginBottom: '8px', borderBottom: '1px dashed #ff3333', paddingBottom: '4px' }}>[THREAT MANAGEMENT LOG]</div>
          {logs.map((log, index) => (
            <div key={index} style={{ marginBottom: '4px' }}>{log}</div>
          ))}
          <div style={{ color: '#ff8888' }}>&gt;&gt; HOST INTRUSION BYPASS LINK COMPLETED...</div>
        </div>

        {/* ACCESS BIO MEMO */}
        <section style={styles.section}>
          <div style={styles.secTitle}>
            <ShieldAlert size={16} />
            <span>01 // ACCESS_BIOGRAPHY_ENVELOPE</span>
          </div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'start', flexWrap: 'wrap' }}>
            {profileImage && (
              <div style={{ width: '100px', height: '100px', border: '1px solid #ff3333', padding: '4px', flexShrink: 0 }}>
                <img 
                  src={profileImage} 
                  alt={name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'hue-rotate(330deg) grayscale(10%) contrast(150%)'
                  }} 
                />
              </div>
            )}
            <p style={styles.bioText}>{bio || 'Awaiting dynamic payload injection...'}</p>
          </div>
        </section>

        {/* SKILLS REGISTERS */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.secTitle}>
              <Cpu size={16} />
              <span>02 // SYSTEM_CAPABILITIES_REGISTERS</span>
            </div>
            <div style={styles.skillsGrid}>
              {skills.map((skill, index) => (
                <div key={index} style={styles.skillCard}>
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

        {/* ACTIVE REPOSITORIES */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.secTitle}>
              <Play size={16} />
              <span>03 // PORTFOLIO_INDEX_SCHEMA</span>
            </div>
            <div style={styles.projectsStack}>
              {projects.map((proj) => (
                <div key={proj._id} style={styles.projectRow}>
                  <div>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <p style={styles.projDesc}>{proj.description}</p>
                    
                    <div style={{ marginBottom: '14px' }}>
                      {proj.techStack && proj.techStack.map((tech, i) => (
                        <span key={i} style={styles.tagPill}>{tech}</span>
                      ))}
                    </div>

                    <div>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          [GET_SOURCE]
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          [DECRYPT_DEPLOY]
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <div style={styles.projRight}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#ff3333' }}>[DATA_LINK]</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TRANSMISSION PORTAL */}
        <section style={styles.section}>
          <div style={styles.secTitle}>
            <Terminal size={16} />
            <span>04 // DISPATCH_CRITICAL_PAYLOAD</span>
          </div>

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>DISPATCHER_IDENTIFIER (NAME)</label>
              <input 
                type="text" 
                required 
                style={styles.input}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>DISPATCHER_ENDPOINT (EMAIL)</label>
              <input 
                type="email" 
                required 
                style={styles.input}
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>PAYLOAD_BUFFER (MESSAGE)</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>

            {status.text && (
              <div style={{
                border: '1px solid #ff3333',
                padding: '12px',
                fontSize: '12px',
                marginBottom: '16px',
                background: 'rgba(255, 0, 0, 0.05)',
                fontFamily: 'monospace',
              }}>
                {status.text}
              </div>
            )}

            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'TRANSMITTING PACKETS...' : 'DISPATCH_COMM_PACKET'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>SYS_TIME: {new Date().getFullYear()} // REALITY_BYPASSED</span>
          <span>
            👁️ TOTAL_SECTOR_TRAFFIC: {userData.views || 0} READS
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CyberpunkRedHacker;
