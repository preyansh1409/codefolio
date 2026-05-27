import React, { useEffect, useRef } from 'react';
import { MapPin, FileText, Eye } from 'lucide-react';

const CyberpunkMatrix = ({ userData, projects }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills } = userData;

  const [visitorName, setVisitorName] = React.useState('');
  const [visitorEmail, setVisitorEmail] = React.useState('');
  const [visitorMessage, setVisitorMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState({ type: '', text: '' });

  const canvasRef = useRef(null);

  // High fidelity Matrix Raining Code canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters: katakana, binary, alphanumeric
    const matrixChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテト';
    const alphabet = matrixChars.split('');

    const fontSize = 14;
    const columns = canvas.width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f0'; // Phosphor green
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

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
        setStatus({ type: 'success', text: 'INTRUSION PACKET BUFFERED BY THE MATRIX GATEWAY.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'MATRIX DISPATCH REJECTED.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'GATEWAY DISCONNECT: PACKET COLLISION.' });
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      background: '#000000',
      color: '#00ff00',
      minHeight: '100vh',
      fontFamily: 'Consolas, Monaco, "Courier New", Courier, monospace',
      padding: '120px 24px 80px 24px',
      position: 'relative',
    },
    canvas: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      opacity: 0.18, // Elegant falling background contrast
      zIndex: 1,
    },
    wrapper: {
      maxWidth: '850px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 5,
    },
    header: {
      border: '1px solid #00ff00',
      background: 'rgba(0, 0, 0, 0.85)',
      padding: '32px',
      borderRadius: '4px',
      boxShadow: '0 0 15px rgba(0, 255, 0, 0.15)',
      marginBottom: '40px',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '11px',
      fontWeight: 'bold',
      color: '#00ff00',
      border: '1px dashed #00ff00',
      padding: '4px 10px',
      marginBottom: '20px',
      textTransform: 'uppercase',
    },
    title: {
      fontSize: 'clamp(28px, 5vw, 44px)',
      fontWeight: 'bold',
      color: '#ffffff',
      margin: '0 0 16px 0',
      textShadow: '0 0 8px #00ff00',
      textTransform: 'uppercase',
    },
    tagline: {
      fontSize: '15px',
      color: '#00cc00',
      lineHeight: 1.5,
      margin: '0 0 24px 0',
    },
    metaRow: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      alignItems: 'center',
      borderTop: '1px dashed #00ff00',
      paddingTop: '20px',
    },
    btnMatrix: {
      background: 'transparent',
      color: '#00ff00',
      border: '1px solid #00ff00',
      padding: '10px 20px',
      borderRadius: '2px',
      fontWeight: 'bold',
      fontSize: '12px',
      textTransform: 'uppercase',
      textDecoration: 'none',
      boxShadow: '0 0 8px rgba(0, 255, 0, 0.2)',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
    },
    section: {
      border: '1px solid #00ff00',
      background: 'rgba(0, 0, 0, 0.9)',
      padding: '32px',
      borderRadius: '4px',
      marginBottom: '40px',
      boxShadow: '0 0 15px rgba(0, 255, 0, 0.1)',
    },
    secTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#00ff00',
      borderBottom: '1px dashed #00ff00',
      paddingBottom: '10px',
      marginBottom: '24px',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
    },
    bioText: {
      fontSize: '14px',
      lineHeight: 1.6,
      color: '#00ff00',
      margin: 0,
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
    },
    skillCard: {
      border: '1px dashed #00ff00',
      padding: '20px',
      background: 'rgba(0, 0, 0, 0.5)',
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
      border: '1px solid #00ff00',
      padding: '2px 6px',
    },
    projectsStack: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    projectRow: {
      border: '1px solid #00ff00',
      background: 'rgba(0, 0, 0, 0.8)',
      padding: '20px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: '20px',
      alignItems: 'center',
    },
    projTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: '0 0 8px 0',
      textTransform: 'uppercase',
    },
    projDesc: {
      fontSize: '13px',
      color: '#00cc00',
      lineHeight: 1.5,
      margin: '0 0 16px 0',
    },
    projLinks: {
      display: 'flex',
      gap: '16px',
    },
    projLink: {
      fontSize: '12px',
      color: '#00ff00',
      textDecoration: 'underline',
      fontWeight: 'bold',
    },
    projRight: {
      width: '120px',
      height: '80px',
      border: '1px solid #00ff00',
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
      filter: 'hue-rotate(90deg) grayscale(20%) contrast(150%)',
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
      border: '1px solid #00ff00',
      background: '#000000',
      color: '#00ff00',
      fontSize: '13px',
      fontFamily: 'inherit',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: '#00ff00',
      color: '#000000',
      border: 'none',
      padding: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      textTransform: 'uppercase',
      fontSize: '13px',
    },
    footer: {
      borderTop: '1px dashed #00ff00',
      paddingTop: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '11px',
    },
  };

  return (
    <div style={styles.container}>
      <canvas ref={canvasRef} style={styles.canvas}></canvas>
      
      {/* Matrix blinks and glow states */}
      <style>{`
        input:focus, textarea:focus {
          box-shadow: 0 0 10px rgba(0, 255, 0, 0.4) !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* MATRIX HEADER CARD */}
        <header style={styles.header}>
          <div style={styles.badge}>
            <Eye size={12} style={{ marginRight: '4px' }} />
            <span>SYS_NEOPROTOCOL: CONNECTED</span>
          </div>
          <h1 style={styles.title}>{name || 'NEO_OPERATOR'}</h1>
          <p style={styles.tagline}>{tagline || 'Free your mind. Decode high-performance systems.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnMatrix}>
                <FileText size={14} />
                <span>LOAD_DOSSIER.BIN</span>
              </a>
            )}
            {location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#00ff00' }}>
                <MapPin size={14} />
                <span>SYS_GRID: {location}</span>
              </div>
            )}
          </div>
        </header>

        {/* PROFILE OVERVIEW */}
        <section style={styles.section}>
          <div style={styles.secTitle}>[// IDENTITY_DECRYPT]</div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'start', flexWrap: 'wrap' }}>
            {profileImage && (
              <div style={{ width: '110px', height: '110px', border: '1px solid #00ff00', padding: '4px', flexShrink: 0 }}>
                <img 
                  src={profileImage} 
                  alt={name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'hue-rotate(90deg) contrast(130%)'
                  }} 
                />
              </div>
            )}
            <p style={styles.bioText}>{bio || 'Decoding matrix connections and backend pipelines.'}</p>
          </div>
        </section>

        {/* TOOLSTACK MAP */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.secTitle}>[// TOOL_LIBRARIES]</div>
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

        {/* WORK SCHEMAS */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.secTitle}>[// ACTIVE_REPOSITORIES]</div>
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

                    <div style={styles.projLinks}>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          [GET_SOURCE]
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projLink}>
                          [DECRYPT_LIVE]
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <div style={styles.projRight}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#00ff00', fontFamily: 'monospace' }}>[DATA_LINK]</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT INTRUSION */}
        <section style={styles.section}>
          <div style={styles.secTitle}>[// SIGNAL_TRANSMISSION]</div>
          {status.text && (
            <div style={{
              padding: '12px',
              border: '1px solid #00ff00',
              fontSize: '12px',
              marginBottom: '16px',
              background: 'rgba(0, 255, 0, 0.05)',
            }}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>PACKET_ID (NAME)</label>
              <input 
                type="text" 
                required 
                style={styles.input}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>LINK_ENDPOINT (EMAIL)</label>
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
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'TRANSMITTING...' : 'DISPATCH_PAYLOAD'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>SYS_TIME: {new Date().getFullYear()} // REALITY_OFFLINE</span>
          <span>
            👁️ TOTAL_SECTOR_HITS: {userData.views || 0}
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CyberpunkMatrix;
