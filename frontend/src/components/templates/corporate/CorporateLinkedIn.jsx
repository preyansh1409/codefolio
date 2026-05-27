import React from 'react';
import { Globe, MapPin, CheckCircle, Briefcase, Award, MessageSquare } from 'lucide-react';
import Github from '../../icons/Github';

const CorporateLinkedIn = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: 'InMail dispatched successfully directly to developer queue!' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Direct messaging failed to transmit.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network dispatch lost. Relays offline.' });
    } finally {
      setLoading(false);
    }
  };

  // LinkedIn Blue styling parameters
  const styles = {
    container: {
      background: isDarkMode ? '#1d2226' : '#f3f2ef',
      color: isDarkMode ? '#f9fafb' : '#191919',
      minHeight: '100vh',
      fontFamily: '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '40px 16px 80px 16px',
      transition: 'background-color 0.2s ease',
    },
    wrapper: {
      maxWidth: '850px',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    // LinkedIn profile header card
    profileCard: {
      background: isDarkMode ? '#1b1f23' : '#ffffff',
      border: `1px solid ${isDarkMode ? '#2f3439' : '#e0e0e0'}`,
      borderRadius: '8px',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 0 0 1px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.03)',
    },
    coverBanner: {
      height: '200px',
      background: isDarkMode 
        ? 'linear-gradient(135deg, #101c2a 0%, #1e3a5f 100%)' 
        : 'linear-gradient(135deg, #a0b2c6 0%, #cbd5e1 100%)',
    },
    avatarWrapper: {
      position: 'relative',
      marginTop: '-90px',
      paddingLeft: '24px',
      marginBottom: '16px',
      display: 'inline-block',
    },
    avatar: {
      width: '152px',
      height: '152px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: `4px solid ${isDarkMode ? '#1b1f23' : '#ffffff'}`,
      background: isDarkMode ? '#1b1f23' : '#ffffff',
    },
    verifiedBadge: {
      position: 'absolute',
      bottom: '12px',
      right: '12px',
      background: '#0a66c2',
      borderRadius: '50%',
      color: '#ffffff',
      padding: '2px',
      border: `2px solid ${isDarkMode ? '#1b1f23' : '#ffffff'}`,
    },
    profileDetails: {
      padding: '0 24px 24px 24px',
    },
    nameRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '4px',
    },
    profileName: {
      fontSize: '24px',
      fontWeight: 600,
      color: isDarkMode ? '#ffffff' : '#191919',
      margin: 0,
    },
    headline: {
      fontSize: '16px',
      color: isDarkMode ? 'rgba(255,255,255,0.7)' : '#5e5e5e',
      lineHeight: 1.4,
      marginBottom: '12px',
      fontWeight: 400,
    },
    locationRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '14px',
      color: isDarkMode ? 'rgba(255,255,255,0.5)' : '#5e5e5e',
      marginBottom: '16px',
    },
    btnGroup: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
    },
    btnConnect: {
      background: '#0a66c2',
      color: '#ffffff',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '24px',
      fontWeight: 600,
      fontSize: '15px',
      textDecoration: 'none',
      cursor: 'pointer',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    btnResume: {
      border: `#0a66c2 1px solid`,
      color: '#0a66c2',
      background: 'transparent',
      padding: '8px 16px',
      borderRadius: '24px',
      fontWeight: 600,
      fontSize: '15px',
      textDecoration: 'none',
    },
    // Standard LinkedIn segment cards
    segmentCard: {
      background: isDarkMode ? '#1b1f23' : '#ffffff',
      border: `1px solid ${isDarkMode ? '#2f3439' : '#e0e0e0'}`,
      borderRadius: '8px',
      padding: '24px',
      boxShadow: '0 0 0 1px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.03)',
      textAlign: 'left',
    },
    segmentTitle: {
      fontSize: '20px',
      fontWeight: 600,
      color: isDarkMode ? '#ffffff' : '#191919',
      marginBottom: '20px',
    },
    bioText: {
      fontSize: '14px',
      lineHeight: 1.6,
      color: isDarkMode ? 'rgba(255,255,255,0.75)' : '#4b5563',
      margin: 0,
    },
    // Experience details
    experienceList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    experienceItem: {
      display: 'grid',
      gridTemplateColumns: '48px 1fr',
      gap: '16px',
    },
    logoBox: {
      width: '48px',
      height: '48px',
      background: isDarkMode ? '#2f3439' : '#f3f2ef',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: `1px solid ${isDarkMode ? '#3f4449' : '#e0e0e0'}`,
      borderRadius: '4px',
    },
    logoText: {
      fontSize: '18px',
      fontWeight: 700,
      color: '#0a66c2',
    },
    roleTitle: {
      fontSize: '16px',
      fontWeight: 600,
      color: isDarkMode ? '#ffffff' : '#191919',
      margin: '0 0 2px 0',
    },
    companyName: {
      fontSize: '14px',
      color: isDarkMode ? 'rgba(255,255,255,0.7)' : '#5e5e5e',
      marginBottom: '4px',
    },
    duration: {
      fontSize: '12px',
      color: isDarkMode ? 'rgba(255,255,255,0.5)' : '#86868b',
      marginBottom: '10px',
    },
    roleDesc: {
      fontSize: '14px',
      color: isDarkMode ? 'rgba(255,255,255,0.75)' : '#4b5563',
      margin: 0,
      lineHeight: 1.5,
    },
    // Projects featured
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '16px',
    },
    projectCard: {
      border: `1px solid ${isDarkMode ? '#2f3439' : '#e0e0e0'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.01)' : '#ffffff',
      borderRadius: '6px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    },
    projImgBox: {
      height: '140px',
      background: isDarkMode ? '#2f3439' : '#f3f2ef',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: `1px solid ${isDarkMode ? '#2f3439' : '#e0e0e0'}`,
    },
    projImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    projInfoBlock: {
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      flex: 1,
    },
    projTitle: {
      fontSize: '15px',
      fontWeight: 600,
      margin: 0,
      color: isDarkMode ? '#ffffff' : '#191919',
    },
    projBody: {
      fontSize: '13px',
      color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#5e5e5e',
      lineHeight: 1.4,
      margin: 0,
    },
    projLinks: {
      display: 'flex',
      gap: '12px',
      marginTop: 'auto',
      paddingTop: '8px',
    },
    projLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '12px',
      color: '#0a66c2',
      textDecoration: 'none',
      fontWeight: 600,
    },
    // Certifications list
    certificationsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    certItem: {
      display: 'flex',
      alignItems: 'start',
      gap: '12px',
    },
    certText: {
      fontSize: '14px',
      color: isDarkMode ? 'rgba(255,255,255,0.85)' : '#191919',
    },
    // Form tags
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '12px',
      fontWeight: 600,
      color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#5e5e5e',
      marginBottom: '6px',
    },
    input: {
      width: '100%',
      padding: '10px',
      borderRadius: '4px',
      border: `1px solid ${isDarkMode ? '#3f4449' : '#cbd5e1'}`,
      background: isDarkMode ? '#2f3439' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#191919',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: '#0a66c2',
      color: '#ffffff',
      border: 'none',
      padding: '12px',
      borderRadius: '24px',
      fontWeight: 600,
      cursor: 'pointer',
      fontSize: '14px',
    },
    footer: {
      textAlign: 'center',
      paddingTop: '20px',
      fontSize: '12px',
      color: isDarkMode ? 'rgba(255,255,255,0.4)' : '#5e5e5e',
      borderTop: `1px solid ${isDarkMode ? '#2f3439' : '#e0e0e0'}`,
    },
  };

  return (
    <div style={styles.container}>
      
      {/* LinkedIn Hover Accents */}
      <style>{`
        .linkedin-smooth-card {
          transition: background-color 0.2s ease, border-color 0.2s ease !important;
        }
        .linkedin-smooth-card:hover {
          background-color: ${isDarkMode ? '#22272c' : '#f9fafb'} !important;
          border-color: ${isDarkMode ? '#3f4449' : '#cbd5e1'} !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* PROFILE CARD */}
        <section style={styles.profileCard}>
          <div style={styles.coverBanner}></div>
          <div style={styles.avatarWrapper}>
            {profileImage ? (
              <img src={profileImage} alt={name} style={styles.avatar} />
            ) : (
              <div style={{ ...styles.avatar, background: '#a0b2c6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', color: '#ffffff', fontWeight: 600 }}>
                {name ? name.charAt(0) : 'P'}
              </div>
            )}
            <div style={styles.verifiedBadge}>
              <CheckCircle size={16} fill="#ffffff" color="#0a66c2" />
            </div>
          </div>

          <div style={styles.profileDetails}>
            <div style={styles.nameRow}>
              <h1 style={styles.profileName}>{name || 'LinkedIn Member'}</h1>
            </div>
            <p style={styles.headline}>{tagline || 'Modular Technical Operations Professional.'}</p>
            
            <div style={styles.locationRow}>
              <MapPin size={14} />
              <span>{location || 'Remote Workspace'}</span>
              <span style={{ color: '#0a66c2', fontWeight: 600, marginLeft: '6px' }}>• Contact info</span>
            </div>

            <div style={styles.btnGroup}>
              <a href="#inmail" style={styles.btnConnect}>Send Message</a>
              {resumeUrl && (
                <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnResume}>
                  View CV / Brief
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ABOUT / SUMMARY SECTION */}
        <section style={styles.segmentCard}>
          <h2 style={styles.segmentTitle}>About</h2>
          <p style={styles.bioText}>{bio || 'System engineering professional specializing in full stack architectures and robust microservices.'}</p>
        </section>

        {/* WORK HISTORY TIMELINE */}
        <section style={styles.segmentCard}>
          <h2 style={styles.segmentTitle}>Experience</h2>
          <div style={styles.experienceList}>
            <div style={styles.experienceItem}>
              <div style={styles.logoBox}>
                <span style={styles.logoText}>CF</span>
              </div>
              <div>
                <h3 style={styles.roleTitle}>Chief Systems Architect</h3>
                <div style={styles.companyName}>CodeFolio Enterprises • Full-time</div>
                <div style={styles.duration}>Jul 2022 - Present • 3 yrs 11 mos</div>
                <p style={styles.roleDesc}>
                  Pioneering technical operations, designing secure database routing models, reordering modules, and delivering high-traffic web apps.
                </p>
              </div>
            </div>
            
            <div style={styles.experienceItem}>
              <div style={styles.logoBox}>
                <Briefcase size={22} style={{ color: '#0a66c2' }} />
              </div>
              <div>
                <h3 style={styles.roleTitle}>VP of Technology Operations</h3>
                <div style={styles.companyName}>Summit Solutions LLC • Full-time</div>
                <div style={styles.duration}>Sep 2019 - Jun 2022 • 2 yrs 10 mos</div>
                <p style={styles.roleDesc}>
                  Managed cloud integrations, provisions parallel transactional frameworks, and oversaw modular developer endpoints.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS AS ENDORSEMENTS */}
        {skills && skills.length > 0 && (
          <section style={styles.segmentCard}>
            <h2 style={styles.segmentTitle}>Skills & Endorsements</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {skills.map((skill, idx) => (
                <div key={idx} style={{ paddingBottom: '16px', borderBottom: idx < skills.length - 1 ? `1px solid ${isDarkMode ? '#2f3439' : '#e0e0e0'}` : 'none' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: isDarkMode ? '#ffffff' : '#191919', marginBottom: '8px' }}>{skill.category}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {skill.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        style={{
                          fontSize: '13px',
                          background: isDarkMode ? '#2f3439' : '#f3f2ef',
                          color: isDarkMode ? 'rgba(255,255,255,0.85)' : '#191919',
                          padding: '6px 12px',
                          borderRadius: '16px',
                          border: `1px solid ${isDarkMode ? '#3f4449' : '#cbd5e1'}`,
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && (
          <section style={styles.segmentCard}>
            <h2 style={styles.segmentTitle}>Featured Projects</h2>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div 
                  key={proj._id} 
                  style={styles.projectCard}
                  className="linkedin-smooth-card"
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
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CERTIFICATIONS / ACHIEVEMENTS */}
        <section style={styles.segmentCard}>
          <h2 style={styles.segmentTitle}>Licenses & Certifications</h2>
          <div style={styles.certificationsList}>
            <div style={styles.certItem}>
              <Award size={20} style={{ color: '#0a66c2', marginTop: '2px' }} />
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 2px 0' }}>Advanced Full-Stack Engineering Certification</h3>
                <div style={{ fontSize: '13px', color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#5e5e5e' }}>MERN Developer Alliance • Issued May 2024</div>
              </div>
            </div>
            <div style={styles.certItem}>
              <Award size={20} style={{ color: '#0a66c2', marginTop: '2px' }} />
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 2px 0' }}>Secure Enterprise Infrastructure Architect</h3>
                <div style={{ fontSize: '13px', color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#5e5e5e' }}>Cloud Architecture Consortium • Issued Nov 2023</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECURE COMMENT BLOCK */}
        <section id="inmail" style={styles.segmentCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <MessageSquare size={20} style={{ color: '#0a66c2' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Send Direct InMail</h2>
          </div>
          
          {status.text && (
            <div style={{
              padding: '12px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#0a66c2' : '#ef4444'}`,
              color: status.type === 'success' ? '#0a66c2' : '#ef4444',
              fontFamily: 'monospace',
              background: status.type === 'success' ? 'rgba(10, 102, 194, 0.05)' : 'rgba(239, 68, 68, 0.05)',
            }}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Sender Identity (Name)</label>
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
              {loading ? 'Dispatched InMail...' : 'Publish InMail Connection'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Member'}. Distributed InMail network channels.</span>
          <span style={{ display: 'block', marginTop: '6px', fontSize: '11px' }}>
            👁️ Registered profile connections: {userData.views || 0} active
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CorporateLinkedIn;
