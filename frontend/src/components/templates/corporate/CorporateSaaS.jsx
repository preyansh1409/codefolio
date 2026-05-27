import React from 'react';
import { Globe, MapPin, FileText, Briefcase, Award } from 'lucide-react';
import Github from '../../icons/Github';

const CorporateSaaS = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: 'Corporate communications dispatch routed successfully.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Error executing request.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network dispatch failure.' });
    } finally {
      setLoading(false);
    }
  };

  // Corporate SaaS executive design parameters
  const styles = {
    container: {
      background: isDarkMode ? '#0b0f19' : '#f8fafc',
      color: isDarkMode ? '#e2e8f0' : '#0f172a',
      minHeight: '100vh',
      fontFamily: '"Playfair Display", Georgia, Cambria, "Times New Roman", Times, serif',
      padding: '120px 24px 80px 24px',
      transition: 'all 0.3s ease',
    },
    wrapper: {
      maxWidth: '1000px',
      margin: '0 auto',
    },
    sansText: {
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    hero: {
      textAlign: 'center',
      marginBottom: '100px',
    },
    tag: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      background: isDarkMode ? 'rgba(217, 119, 6, 0.1)' : 'rgba(217, 119, 6, 0.05)',
      color: '#d97706',
      border: '1px solid rgba(217, 119, 6, 0.25)',
      fontSize: '12px',
      fontWeight: 700,
      padding: '6px 14px',
      borderRadius: '50px',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: '28px',
    },
    title: {
      fontSize: 'clamp(38px, 6vw, 64px)',
      fontWeight: 800,
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
      color: isDarkMode ? '#ffffff' : '#0f172a',
      marginBottom: '24px',
    },
    subtitle: {
      fontSize: '20px',
      color: isDarkMode ? '#94a3b8' : '#475569',
      maxWidth: '750px',
      margin: '0 auto 36px auto',
      lineHeight: 1.5,
      fontWeight: 400,
    },
    metaRow: {
      display: 'flex',
      justifyContent: 'center',
      gap: '16px',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    btnCorp: {
      background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
      color: '#ffffff',
      padding: '12px 28px',
      borderRadius: '8px',
      fontWeight: 600,
      fontSize: '14px',
      textDecoration: 'none',
      boxShadow: '0 8px 24px rgba(217, 119, 6, 0.2)',
      transition: 'transform 0.2s',
    },
    btnSec: {
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
      color: isDarkMode ? '#e2e8f0' : '#0f172a',
      padding: '12px 28px',
      borderRadius: '8px',
      fontWeight: 600,
      fontSize: '14px',
      textDecoration: 'none',
    },
    section: {
      marginBottom: '90px',
    },
    sectionLabel: {
      fontSize: '12px',
      fontWeight: 700,
      color: '#d97706',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      marginBottom: '10px',
    },
    sectionTitle: {
      fontSize: '32px',
      fontWeight: 700,
      color: isDarkMode ? '#ffffff' : '#0f172a',
      marginBottom: '32px',
    },
    bioCard: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
      padding: '40px',
      borderRadius: '16px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: '32px',
      alignItems: 'center',
    },
    avatar: {
      width: '100px',
      height: '100px',
      borderRadius: '16px',
      objectFit: 'cover',
      border: '2px solid #d97706',
    },
    bioText: {
      fontSize: '18px',
      lineHeight: 1.6,
      color: isDarkMode ? '#94a3b8' : '#334155',
      margin: 0,
    },
    skillsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '24px',
    },
    skillBox: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
      padding: '24px',
      borderRadius: '12px',
    },
    skillCategory: {
      fontSize: '18px',
      fontWeight: 700,
      color: isDarkMode ? '#ffffff' : '#0f172a',
      marginBottom: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    tags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
      padding: 0,
      margin: 0,
      listStyle: 'none',
    },
    tagPill: {
      fontSize: '12px',
      fontWeight: 500,
      background: isDarkMode ? 'rgba(255,255,255,0.04)' : '#f1f5f9',
      color: isDarkMode ? '#94a3b8' : '#475569',
      padding: '4px 10px',
      borderRadius: '6px',
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '32px',
    },
    projCard: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
      borderRadius: '16px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 10px 30px rgba(0,0,0,0.01)',
    },
    projImgBox: {
      height: '180px',
      background: isDarkMode ? 'rgba(255,255,255,0.02)' : '#e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    projBody: {
      padding: '24px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    projTitle: {
      fontSize: '20px',
      fontWeight: 700,
      margin: 0,
    },
    projDesc: {
      fontSize: '14px',
      lineHeight: 1.5,
      color: isDarkMode ? '#94a3b8' : '#475569',
      margin: 0,
    },
    projFooter: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 'auto',
      paddingTop: '16px',
      borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0'}`,
    },
    contactCard: {
      background: isDarkMode ? '#111827' : '#ffffff',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
      borderRadius: '16px',
      padding: '40px',
    },
    formRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginBottom: '20px',
    },
    formInput: {
      width: '100%',
      padding: '14px',
      borderRadius: '8px',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : '#cbd5e1'}`,
      background: isDarkMode ? '#0f172a' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#0f172a',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
    },
    submit: {
      background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
      color: '#ffffff',
      padding: '14px 28px',
      borderRadius: '8px',
      fontWeight: 600,
      border: 'none',
      width: '100%',
      cursor: 'pointer',
      fontSize: '14px',
      boxShadow: '0 8px 24px rgba(217, 119, 6, 0.15)',
    },
    footer: {
      marginTop: '100px',
      paddingTop: '32px',
      borderTop: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0'}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
      color: '#64748b',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* HERO SECTION */}
        <section style={styles.hero}>
          <div style={{ ...styles.sansText, ...styles.tag }}>
            <Award size={12} style={{ marginRight: '6px' }} />
            <span>Consulting Partner</span>
          </div>
          <h1 style={styles.title}>{name || 'Lead Consultant'}</h1>
          <p style={styles.subtitle}>{tagline || 'Orchestrating robust SaaS solutions.'}</p>
          
          <div style={{ ...styles.sansText, ...styles.metaRow }}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnCorp}>
                <FileText size={14} style={{ marginRight: '6px' }} />
                Request Technical Brief
              </a>
            )}
            {location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#64748b' }}>
                <MapPin size={14} />
                <span>{location}</span>
              </div>
            )}
          </div>
        </section>

        {/* PROFILE OVERVIEW */}
        <section style={styles.section}>
          <div style={{ ...styles.sansText, ...styles.sectionLabel }}>01 // Profile Summary</div>
          <h2 style={styles.sectionTitle}>Executive Introduction</h2>
          <div style={styles.bioCard}>
            {profileImage && (
              <img src={profileImage} alt={name} style={styles.avatar} />
            )}
            <p style={styles.bioText}>{bio || 'System engineering director.'}</p>
          </div>
        </section>

        {/* TECHNICAL WORKSPACE */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={{ ...styles.sansText, ...styles.sectionLabel }}>02 // Skill Domains</div>
            <h2 style={styles.sectionTitle}>Enterprise Architecture Stack</h2>
            <div style={{ ...styles.sansText, ...styles.skillsContainer }}>
              {skills.map((skill, index) => (
                <div key={index} style={styles.skillBox}>
                  <h4 style={styles.skillCategory}>
                    <Briefcase size={16} style={{ color: '#d97706' }} />
                    <span>{skill.category}</span>
                  </h4>
                  <ul style={styles.tags}>
                    {skill.tags.map((tag, tIdx) => (
                      <li key={tIdx} style={styles.tagPill}>{tag}</li>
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
            <div style={{ ...styles.sansText, ...styles.sectionLabel }}>03 // Case Showcases</div>
            <h2 style={styles.sectionTitle}>Corporate Deliverables Showcase</h2>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div key={proj._id} style={styles.projCard}>
                  <div style={styles.projImgBox}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '13px', color: '#64748b' }}>No Case Study Graph</span>
                    )}
                  </div>
                  <div style={styles.projBody}>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <p style={styles.projDesc}>{proj.description}</p>
                    
                    <div style={{ ...styles.sansText, ...styles.projFooter }}>
                      <div style={styles.tags}>
                        {proj.techStack && proj.techStack.slice(0, 3).map((tech, i) => (
                          <span key={i} style={styles.tagPill}>{tech}</span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {proj.githubUrl && (
                          <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={{ color: '#d97706' }}>
                            <Github size={16} />
                          </a>
                        )}
                        {proj.liveUrl && (
                          <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={{ color: '#d97706' }}>
                            <Globe size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECURE CHANNEL */}
        <section style={styles.section}>
          <div style={{ ...styles.sansText, ...styles.sectionLabel }}>04 // Contact Brief</div>
          <h2 style={styles.sectionTitle}>Secure Enterprise Routing Channel</h2>
          <div style={{ ...styles.sansText, ...styles.contactCard }}>
            {status.text && (
              <div style={{
                padding: '14px 18px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                marginBottom: '24px',
                background: status.type === 'success' ? 'rgba(52, 211, 153, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: status.type === 'success' ? '#10b981' : '#ef4444',
                border: `1px solid ${status.type === 'success' ? 'rgba(52, 211, 153, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
              }}>
                {status.text}
              </div>
            )}

            <form onSubmit={handleContactSubmit}>
              <div style={styles.formRow}>
                <input 
                  type="text" 
                  placeholder="Official Sender Name" 
                  required 
                  style={styles.formInput}
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                />
                <input 
                  type="email" 
                  placeholder="Official Sender Email Address" 
                  required 
                  style={styles.formInput}
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <textarea 
                  placeholder="Project specifications, consultant requirements, or business briefings..." 
                  required 
                  rows="4" 
                  style={{ ...styles.formInput, resize: 'none' }}
                  value={visitorMessage}
                  onChange={(e) => setVisitorMessage(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading} style={styles.submit}>
                {loading ? 'Routing Communications...' : 'Dispatch Corporate Inquiry'}
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ ...styles.sansText, ...styles.footer }}>
          <span>© {new Date().getFullYear()} {name || 'Director'}. Enterprise Solutions.</span>
          <span style={{ 
            background: isDarkMode ? '#111827' : '#ffffff', 
            padding: '6px 14px', 
            borderRadius: '50px', 
            border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : '#e2e8f0'}`,
            fontSize: '11px',
            fontWeight: 700,
          }}>
            👁️ Registered page reads: {userData.views || 0} hits
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CorporateSaaS;
