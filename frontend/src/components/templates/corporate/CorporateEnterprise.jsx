import React from 'react';
import { Globe, MapPin, FileText, Database, Shield, Server, Cpu, Activity } from 'lucide-react';
import Github from '../../icons/Github';

const CorporateEnterprise = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: '✔ Connection secure. Message packets fully routed to corporate server.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Routing packet rejected by security gateway.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Pipeline error: Secure gateway offline.' });
    } finally {
      setLoading(false);
    }
  };

  // Enterprise Cobalt Blue Design System Tokens
  const styles = {
    container: {
      background: isDarkMode ? '#0b0f19' : '#f0f4f8',
      color: isDarkMode ? '#e2e8f0' : '#1e293b',
      minHeight: '100vh',
      fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", sans-serif',
      padding: '120px 24px 80px 24px',
      transition: 'background-color 0.2s ease',
    },
    wrapper: {
      maxWidth: '1020px',
      margin: '0 auto',
    },
    hero: {
      marginBottom: '64px',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '11px',
      fontWeight: 700,
      background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.08)',
      color: isDarkMode ? '#60a5fa' : '#2563eb',
      border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.2)' : 'rgba(37, 99, 235, 0.15)'}`,
      padding: '6px 14px',
      borderRadius: '4px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '24px',
    },
    title: {
      fontSize: 'clamp(34px, 5vw, 48px)',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
      margin: '0 0 20px 0',
      color: isDarkMode ? '#ffffff' : '#0f172a',
    },
    subtitle: {
      fontSize: '16px',
      color: isDarkMode ? '#94a3b8' : '#475569',
      lineHeight: 1.5,
      maxWidth: '720px',
      margin: '0 0 32px 0',
    },
    metaRow: {
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    btnPrimary: {
      background: isDarkMode ? '#2563eb' : '#1d4ed8',
      color: '#ffffff',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '6px',
      fontWeight: 600,
      fontSize: '13px',
      textDecoration: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
    },
    btnSec: {
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.02)' : '#ffffff',
      color: isDarkMode ? '#cbd5e1' : '#475569',
      padding: '10px 20px',
      borderRadius: '6px',
      fontWeight: 600,
      fontSize: '13px',
      textDecoration: 'none',
    },
    // Telemetry dashboard section
    telemetryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
      marginBottom: '56px',
    },
    telemetryCard: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
      borderRadius: '8px',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
    },
    telemetryLabel: {
      fontSize: '11px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      color: isDarkMode ? '#94a3b8' : '#64748b',
      marginBottom: '4px',
    },
    telemetryVal: {
      fontSize: '18px',
      fontWeight: 700,
      color: isDarkMode ? '#ffffff' : '#0f172a',
    },
    section: {
      paddingTop: '48px',
      borderTop: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
      marginBottom: '56px',
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: isDarkMode ? '#60a5fa' : '#2563eb',
      marginBottom: '24px',
    },
    // Profile view
    profileRow: {
      display: 'grid',
      gridTemplateColumns: profileImage ? '140px 1fr' : '1fr',
      gap: '32px',
      alignItems: 'start',
    },
    avatar: {
      width: '140px',
      height: '140px',
      borderRadius: '8px',
      objectFit: 'cover',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
    },
    bioText: {
      fontSize: '15px',
      lineHeight: 1.6,
      color: isDarkMode ? '#cbd5e1' : '#334155',
      margin: 0,
    },
    // Skills categories
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '20px',
    },
    skillCard: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
      borderRadius: '8px',
      padding: '24px',
    },
    skillTitle: {
      fontSize: '14px',
      fontWeight: 700,
      marginBottom: '16px',
      color: isDarkMode ? '#ffffff' : '#0f172a',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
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
      background: isDarkMode ? 'rgba(59, 130, 246, 0.08)' : '#f1f5f9',
      color: isDarkMode ? '#60a5fa' : '#1d4ed8',
      padding: '4px 8px',
      borderRadius: '4px',
      border: `1px solid ${isDarkMode ? 'rgba(59, 130, 246, 0.15)' : 'rgba(37, 99, 235, 0.08)'}`,
    },
    // Projects dashboard
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
    },
    projectCard: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
      borderRadius: '8px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 12px rgba(0,0,0,0.01)',
    },
    projImgBox: {
      height: '160px',
      background: isDarkMode ? '#1f2937' : '#e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    projInfoBlock: {
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      flex: 1,
    },
    projTitle: {
      fontSize: '16px',
      fontWeight: 700,
      margin: 0,
      color: isDarkMode ? '#ffffff' : '#0f172a',
    },
    projBody: {
      fontSize: '13px',
      color: isDarkMode ? '#94a3b8' : '#475569',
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
      fontWeight: 600,
      color: isDarkMode ? '#60a5fa' : '#2563eb',
      textDecoration: 'none',
    },
    // Form elements
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      fontWeight: 600,
      color: isDarkMode ? '#94a3b8' : '#475569',
      marginBottom: '6px',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    input: {
      width: '100%',
      padding: '12px',
      borderRadius: '6px',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : '#cbd5e1'}`,
      background: isDarkMode ? '#111827' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#0f172a',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: isDarkMode ? '#2563eb' : '#1d4ed8',
      color: '#ffffff',
      border: 'none',
      padding: '14px',
      borderRadius: '6px',
      fontWeight: 600,
      cursor: 'pointer',
      fontSize: '14px',
    },
    footer: {
      borderTop: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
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
      
      {/* Enterprise Card Transitions */}
      <style>{`
        .enterprise-smooth-card {
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease !important;
        }
        .enterprise-smooth-card:hover {
          transform: translateY(-2px);
          border-color: ${isDarkMode ? '#60a5fa' : '#2563eb'} !important;
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.06) !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* HERO SECTION */}
        <header style={styles.hero}>
          <div style={styles.badge}>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6', marginRight: '6px' }}></span>
            <span>SYSTEM STATE: ACTIVE / SECURABLE</span>
          </div>
          <h1 style={styles.title}>{name || 'Enterprise Developer'}</h1>
          <p style={styles.subtitle}>{tagline || 'Building scalable cloud microservices, high-traffic APIs, and modular frontends.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnPrimary}>
                <FileText size={14} />
                <span>Technical Specifications</span>
              </a>
            )}
            <a href="#contact" style={styles.btnSec}>Inquire Pipeline</a>
            {location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#64748b', marginLeft: '12px' }}>
                <MapPin size={14} />
                <span>{location}</span>
              </div>
            )}
          </div>
        </header>

        {/* SYSTEM TELEMETRY TELEM WIDGETS */}
        <section style={styles.telemetryGrid}>
          <div style={styles.telemetryCard}>
            <Activity size={24} style={{ color: isDarkMode ? '#60a5fa' : '#2563eb' }} />
            <div>
              <div style={styles.telemetryLabel}>Operational Latency</div>
              <div style={styles.telemetryVal}>14 ms (Optimal)</div>
            </div>
          </div>
          <div style={styles.telemetryCard}>
            <Database size={24} style={{ color: isDarkMode ? '#60a5fa' : '#2563eb' }} />
            <div>
              <div style={styles.telemetryLabel}>Node Connections</div>
              <div style={styles.telemetryVal}>99.99% Uptime</div>
            </div>
          </div>
          <div style={styles.telemetryCard}>
            <Shield size={24} style={{ color: isDarkMode ? '#60a5fa' : '#2563eb' }} />
            <div>
              <div style={styles.telemetryLabel}>Secured Gateways</div>
              <div style={styles.telemetryVal}>SSH / JWT Tunnel</div>
            </div>
          </div>
        </section>

        {/* BIO SYSTEM SUMMARY */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>Overview // System Core</div>
          <div style={styles.profileRow}>
            {profileImage && (
              <img src={profileImage} alt={name} style={styles.avatar} />
            )}
            <p style={styles.bioText}>{bio || 'System engineering specialist.'}</p>
          </div>
        </section>

        {/* TECH STACK MODULES */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>Stack Modules // Dependencies</div>
            <div style={styles.skillsGrid}>
              {skills.map((skill, idx) => (
                <div key={idx} style={styles.skillCard}>
                  <h3 style={styles.skillTitle}>
                    {idx % 3 === 0 ? <Server size={16} style={{ color: '#2563eb' }} /> : idx % 3 === 1 ? <Cpu size={16} style={{ color: '#2563eb' }} /> : <Database size={16} style={{ color: '#2563eb' }} />}
                    <span>{skill.category}</span>
                  </h3>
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

        {/* PRODUCTION REPOSITORIES */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>Production Repositories // Shipped Packages</div>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div 
                  key={proj._id} 
                  style={styles.projectCard}
                  className="enterprise-smooth-card"
                >
                  <div style={styles.projImgBox}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#666', fontFamily: 'monospace' }}>[no_deployment_preview]</span>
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

        {/* SECURE COMMENT BLOCK */}
        <section id="contact" style={styles.section}>
          <div style={styles.sectionTitle}>Secure Tunnel // Transmission Dispatch</div>
          {status.text && (
            <div style={{
              padding: '12px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#3b82f6' : '#ef4444'}`,
              color: status.type === 'success' ? '#3b82f6' : '#ef4444',
              fontFamily: 'monospace',
              background: status.type === 'success' ? 'rgba(59, 130, 246, 0.05)' : 'rgba(239, 68, 68, 0.05)',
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
              <label style={styles.label}>Packet Payload</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'Routing Packages...' : 'Publish Transmission Packet'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Enterprise'}. Distributed server grids.</span>
          <span style={{ 
            background: isDarkMode ? '#111827' : '#ffffff', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
            fontSize: '11px',
            fontWeight: 600,
          }}>
            👁️ Telemetry read hits: {userData.views || 0}
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CorporateEnterprise;
