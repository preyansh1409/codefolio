import React from 'react';
import { Terminal, Cpu, ShieldAlert, CheckCircle, MapPin, Send, FileText } from 'lucide-react';

const CyberpunkTerminal = ({ userData, projects }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills } = userData;

  const [visitorName, setVisitorName] = React.useState('');
  const [visitorEmail, setVisitorEmail] = React.useState('');
  const [visitorMessage, setVisitorMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState({ type: '', text: '' });
  const [terminalLogs, setTerminalLogs] = React.useState([
    'Initializing Secure Core Connection...',
    'Authenticating handshake... SUCCESS',
    'Portfolios database linked successfully.'
  ]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });
    
    const newLogs = [...terminalLogs, `>> Packet payload upload initiated from ${visitorEmail}...`];
    setTerminalLogs(newLogs);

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
        setStatus({ type: 'success', text: 'MESSAGE ROUTED TO TERMINAL CONSOLE SECURELY.' });
        setTerminalLogs(prev => [...prev, '>> Status: 200 OK. Packets uploaded to remote database gateway.']);
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'GATEWAY DENIED SUBMISSION.' });
        setTerminalLogs(prev => [...prev, '>> Error: 403 Forbidden. Packet upload aborted.']);
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'CONNECTION ERROR: SECURE HANDSHAKE OFFLINE.' });
      setTerminalLogs(prev => [...prev, '>> Network Error. Handshake failure. Check internet gateway connectivity.']);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      background: '#000000',
      color: '#33ff33',
      minHeight: '100vh',
      fontFamily: 'Consolas, Monaco, "Courier New", Courier, monospace',
      padding: '80px 24px 80px 24px',
      position: 'relative',
      overflow: 'hidden',
    },
    // CRT scanline overlay effect
    scanlines: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
      backgroundSize: '100% 4px, 6px 100%',
      pointerEvents: 'none',
      zIndex: 9999,
    },
    wrapper: {
      maxWidth: '840px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
    },
    header: {
      border: '1px solid #33ff33',
      background: 'rgba(0, 20, 0, 0.2)',
      padding: '24px',
      marginBottom: '32px',
      boxShadow: '0 0 15px rgba(51, 255, 51, 0.1)',
    },
    title: {
      fontSize: 'clamp(28px, 5vw, 44px)',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      margin: '0 0 12px 0',
      textShadow: '0 0 8px rgba(51, 255, 51, 0.5)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    tagline: {
      fontSize: '15px',
      lineHeight: 1.5,
      color: '#22cc22',
      marginBottom: '20px',
    },
    metaGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '12px',
      fontSize: '13px',
      borderTop: '1px dashed #33ff33',
      paddingTop: '20px',
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    section: {
      border: '1px solid #33ff33',
      background: 'rgba(0, 20, 0, 0.1)',
      padding: '28px',
      marginBottom: '32px',
      boxShadow: '0 0 15px rgba(51, 255, 51, 0.05)',
    },
    sectionTitle: {
      fontSize: '15px',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      borderBottom: '1px solid #33ff33',
      paddingBottom: '8px',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    avatarBox: {
      width: '100px',
      height: '100px',
      border: '1px solid #33ff33',
      padding: '4px',
      display: 'inline-block',
      marginBottom: '16px',
    },
    avatar: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'hue-rotate(90deg) contrast(150%) brightness(90%) grayscale(50%)',
    },
    bioText: {
      fontSize: '14px',
      lineHeight: 1.6,
      color: '#33ff33',
      margin: 0,
    },
    skillsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '24px',
    },
    skillBox: {
      borderLeft: '2px solid #33ff33',
      paddingLeft: '16px',
    },
    skillCategory: {
      fontSize: '14px',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      marginBottom: '12px',
    },
    list: {
      padding: 0,
      margin: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    },
    listItem: {
      fontSize: '13px',
      color: '#22cc22',
    },
    projectsStack: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    projectRow: {
      border: '1px dashed #33ff33',
      padding: '20px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: '20px',
      alignItems: 'start',
    },
    projTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: '0 0 10px 0',
      textTransform: 'uppercase',
    },
    projDesc: {
      fontSize: '13px',
      lineHeight: 1.5,
      color: '#22cc22',
      margin: '0 0 16px 0',
    },
    techPill: {
      fontSize: '11px',
      border: '1px solid #33ff33',
      padding: '2px 8px',
      marginRight: '6px',
      marginBottom: '6px',
      display: 'inline-block',
    },
    projLink: {
      fontSize: '13px',
      color: '#33ff33',
      textDecoration: 'underline',
      marginRight: '16px',
      fontWeight: 'bold',
    },
    // Console diagnostic block
    logConsole: {
      background: '#000800',
      border: '1px solid #33ff33',
      padding: '16px',
      maxHeight: '180px',
      overflowY: 'auto',
      marginBottom: '32px',
      fontSize: '12px',
      lineHeight: 1.4,
    },
    formGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      fontSize: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: '#33ff33',
      marginBottom: '8px',
    },
    input: {
      width: '100%',
      padding: '12px',
      border: '1px solid #33ff33',
      background: 'transparent',
      color: '#33ff33',
      fontSize: '14px',
      fontFamily: 'inherit',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      background: '#33ff33',
      color: '#000000',
      border: 'none',
      padding: '12px 24px',
      fontWeight: 'bold',
      fontSize: '13px',
      textTransform: 'uppercase',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
    },
    footer: {
      borderTop: '1px solid #33ff33',
      paddingTop: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.scanlines}></div>

      {/* Retro Phosphor Glow & Cursor Blinking styles */}
      <style>{`
        input:focus, textarea:focus {
          box-shadow: 0 0 10px rgba(51, 255, 51, 0.5) !important;
          border-color: #33ff33 !important;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .blinker {
          animation: blink 1s infinite;
          display: inline-block;
          width: 8px;
          height: 15px;
          background: #33ff33;
          margin-left: 4px;
          vertical-align: middle;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* HEADER AREA */}
        <header style={styles.header}>
          <h1 style={styles.title}>
            <Terminal size={32} />
            <span>{name || 'CORE_TERMINAL'}</span>
          </h1>
          <p style={styles.tagline}>{tagline || 'Technical terminal interface. Direct pipeline active.'}</p>
          
          <div style={styles.metaGrid}>
            <div style={styles.metaItem}>
              <Cpu size={14} />
              <span>CORE: STACK_ONLINE</span>
            </div>
            {location && (
              <div style={styles.metaItem}>
                <MapPin size={14} />
                <span>LOC: {location}</span>
              </div>
            )}
            {resumeUrl && (
              <div style={styles.metaItem}>
                <FileText size={14} />
                <a href={resumeUrl} target="_blank" rel="noreferrer" style={{ color: '#33ff33', textDecoration: 'underline' }}>
                  FETCH_RESUME.EXE
                </a>
              </div>
            )}
          </div>
        </header>

        {/* LOG CONSOLE DIAGNOSTICS */}
        <div style={styles.logConsole}>
          <div style={{ color: '#88ff88', marginBottom: '8px', borderBottom: '1px dashed #33ff33', paddingBottom: '4px' }}>[SYSTEM DIAGNOSTICS LOG]</div>
          {terminalLogs.map((log, index) => (
            <div key={index} style={{ marginBottom: '4px' }}>
              {`>> ${log}`}
            </div>
          ))}
          <div>
            &gt; SYSTEM STATE: RUNNING<span className="blinker"></span>
          </div>
        </div>

        {/* SECTION 01: PROFILE ABOUT */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>
            <ShieldAlert size={16} />
            <span>01 // ACCESS_BIO_MEMORANDUM</span>
          </div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'start', flexWrap: 'wrap' }}>
            {profileImage && (
              <div style={styles.avatarBox}>
                <img src={profileImage} alt={name} style={styles.avatar} />
              </div>
            )}
            <div style={{ flex: 1 }}>
              <p style={styles.bioText}>{bio || 'No colored interference. Direct technical architecture.'}</p>
            </div>
          </div>
        </section>

        {/* SECTION 02: CAPABILITIES */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>
              <Cpu size={16} />
              <span>02 // SKILL_REGISTERS</span>
            </div>
            <div style={styles.skillsContainer}>
              {skills.map((skill, idx) => (
                <div key={idx} style={styles.skillBox}>
                  <h4 style={styles.skillCategory}>{skill.category}</h4>
                  <ul style={styles.list}>
                    {skill.tags.map((tag, tIdx) => (
                      <li key={tIdx} style={styles.listItem}>
                        {`[+] ${tag}`}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 03: FEATURED REPOSITORIES */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>
              <CheckCircle size={16} />
              <span>03 // PORTFOLIO_INDEX_DATA</span>
            </div>
            <div style={styles.projectsStack}>
              {projects.map((proj) => (
                <div key={proj._id} style={styles.projectRow}>
                  <div>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <p style={styles.projDesc}>{proj.description}</p>
                    
                    <div style={{ marginBottom: '16px' }}>
                      {proj.techStack && proj.techStack.map((tech, i) => (
                        <span key={i} style={styles.techPill}>{tech}</span>
                      ))}
                    </div>

                    <div>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          [GET_SOURCE_CODE]
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          [LAUNCH_APPLICATION]
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 04: CONTACT CHANNEL */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>
            <Terminal size={16} />
            <span>04 // DISPATCH_SECURE_TUNNEL</span>
          </div>

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>ENTER_IDENTIFIER (Name)</label>
              <input 
                type="text" 
                required 
                style={styles.input}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>ENTER_EMAIL_ENDPOINT</label>
              <input 
                type="email" 
                required 
                style={styles.input}
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>PAYLOAD_TRANSMISSION (Message)</label>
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
                border: '1px solid #33ff33',
                padding: '12px',
                fontSize: '13px',
                marginBottom: '20px',
                background: 'rgba(0, 20, 0, 0.3)',
              }}>
                {status.text}
              </div>
            )}

            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              <Send size={14} />
              <span>{loading ? 'UPLOADING...' : 'DISPATCH_PAYLOAD'}</span>
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>SYS_EPOCH: {new Date().getFullYear()} // ALL_RIGHTS_RESERVED</span>
          <span>
            👁️ TRAFFIC_INDEX: {userData.views || 0} READS
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CyberpunkTerminal;
