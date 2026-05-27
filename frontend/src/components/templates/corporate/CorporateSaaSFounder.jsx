import React from 'react';
import { Globe, MapPin, FileText, Star, TrendingUp, Users, Zap } from 'lucide-react';
import Github from '../../icons/Github';

const CorporateSaaSFounder = ({ userData, projects, isDarkMode }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills, corporateStats } = userData;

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
        setStatus({ type: 'success', text: 'Official inquiry dispatched. Our partners will contact you shortly.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Transmission failed.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network lost. Secure relay offline.' });
    } finally {
      setLoading(false);
    }
  };

  // SaaS Founder Design Tokens (Premium Midnight Teal / Indigo theme)
  const styles = {
    container: {
      background: isDarkMode ? '#030712' : '#f9fafb',
      color: isDarkMode ? '#f3f4f6' : '#111827',
      minHeight: '100vh',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      padding: '120px 24px 80px 24px',
      transition: 'background-color 0.2s ease',
    },
    wrapper: {
      maxWidth: '1000px',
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
      fontSize: '12px',
      fontWeight: 600,
      background: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.05)',
      color: '#6366f1',
      border: '1px solid rgba(99, 102, 241, 0.2)',
      padding: '6px 14px',
      borderRadius: '50px',
      marginBottom: '28px',
    },
    title: {
      fontSize: 'clamp(36px, 6vw, 60px)',
      fontWeight: 800,
      letterSpacing: '-0.04em',
      lineHeight: 1.1,
      margin: '0 0 24px 0',
      color: isDarkMode ? '#ffffff' : '#111827',
    },
    subtitle: {
      fontSize: '18px',
      color: isDarkMode ? '#9ca3af' : '#4b5563',
      lineHeight: 1.5,
      maxWidth: '720px',
      margin: '0 0 36px 0',
      fontWeight: 400,
    },
    metaRow: {
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    btnPrimary: {
      background: '#6366f1',
      color: '#ffffff',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px',
      fontWeight: 600,
      fontSize: '14px',
      textDecoration: 'none',
      cursor: 'pointer',
      boxShadow: '0 4px 14px rgba(99, 102, 241, 0.3)',
      transition: 'all 0.2s',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
    },
    btnSec: {
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.02)' : '#ffffff',
      color: isDarkMode ? '#d1d5db' : '#4b5563',
      padding: '12px 24px',
      borderRadius: '8px',
      fontWeight: 600,
      fontSize: '14px',
      textDecoration: 'none',
    },
    section: {
      paddingTop: '56px',
      borderTop: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
      marginBottom: '72px',
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.15em',
      color: '#6366f1',
      marginBottom: '32px',
    },
    // Metrics layout
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '24px',
    },
    metricCard: {
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.01)' : '#ffffff',
      padding: '28px 24px',
      borderRadius: '12px',
      textAlign: 'center',
      boxShadow: '0 4px 20px rgba(0,0,0,0.01)',
    },
    metricValue: {
      fontSize: '36px',
      fontWeight: 800,
      color: isDarkMode ? '#ffffff' : '#111827',
      marginBottom: '8px',
      letterSpacing: '-0.02em',
    },
    metricLabel: {
      fontSize: '13px',
      color: isDarkMode ? '#9ca3af' : '#6b7280',
      fontWeight: 500,
    },
    // Timeline layouts for experience
    timeline: {
      display: 'flex',
      flexDirection: 'column',
      gap: '32px',
      position: 'relative',
      paddingLeft: '24px',
      borderLeft: `2px solid ${isDarkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
    },
    timelineItem: {
      position: 'relative',
    },
    timelineDot: {
      position: 'absolute',
      left: '-31px',
      top: '4px',
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      background: '#6366f1',
      border: `2px solid ${isDarkMode ? '#030712' : '#f9fafb'}`,
    },
    roleTitle: {
      fontSize: '16px',
      fontWeight: 700,
      color: isDarkMode ? '#ffffff' : '#111827',
      margin: '0 0 6px 0',
    },
    roleCompany: {
      fontSize: '14px',
      color: '#6366f1',
      fontWeight: 600,
      marginBottom: '10px',
    },
    // Projects layouts
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
      gap: '24px',
    },
    projectCard: {
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.01)' : '#ffffff',
      borderRadius: '12px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 20px rgba(0,0,0,0.01)',
    },
    projImgBox: {
      height: '170px',
      background: isDarkMode ? '#111827' : '#f3f4f6',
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
      fontSize: '18px',
      fontWeight: 700,
      margin: 0,
      color: isDarkMode ? '#ffffff' : '#111827',
    },
    projBody: {
      fontSize: '13px',
      color: isDarkMode ? '#9ca3af' : '#4b5563',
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
      color: '#6366f1',
      textDecoration: 'none',
    },
    // Testimonials layouts
    testimonialsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '24px',
    },
    testimonialCard: {
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)'}`,
      background: isDarkMode ? 'rgba(255,255,255,0.01)' : '#ffffff',
      padding: '24px',
      borderRadius: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    testimonialQuote: {
      fontSize: '14px',
      lineHeight: 1.6,
      color: isDarkMode ? '#d1d5db' : '#374151',
      fontStyle: 'italic',
      margin: 0,
    },
    testimonialAuthor: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginTop: 'auto',
    },
    authorAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: '#6366f1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontWeight: 700,
      fontSize: '14px',
    },
    authorName: {
      fontSize: '13px',
      fontWeight: 700,
      color: isDarkMode ? '#ffffff' : '#111827',
    },
    authorTitle: {
      fontSize: '11px',
      color: isDarkMode ? '#9ca3af' : '#6b7280',
    },
    // Contact Form Styling
    formGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      fontSize: '12px',
      fontWeight: 600,
      color: isDarkMode ? '#9ca3af' : '#4b5563',
      marginBottom: '6px',
    },
    input: {
      width: '100%',
      padding: '12px',
      borderRadius: '8px',
      border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.08)' : '#cbd5e1'}`,
      background: isDarkMode ? '#111827' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#111827',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: '#6366f1',
      color: '#ffffff',
      border: 'none',
      padding: '14px',
      borderRadius: '8px',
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
      color: isDarkMode ? '#9ca3af' : '#6b7280',
    },
  };

  return (
    <div style={styles.container}>
      
      {/* Dynamic slide hover styles */}
      <style>{`
        .founder-smooth-card {
          transition: transform 0.2s ease, border-color 0.2s ease !important;
        }
        .founder-smooth-card:hover {
          transform: translateY(-4px);
          border-color: #6366f1 !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* HERO SECTION */}
        <header style={styles.hero}>
          <div style={styles.badge}>
            <TrendingUp size={12} />
            <span>SaaS BUILDER & FOUNDER REGISTERED</span>
          </div>
          <h1 style={styles.title}>{name || 'SaaS Founder'}</h1>
          <p style={styles.subtitle}>{tagline || 'Building modular digital endpoints and high-growth software suites.'}</p>
          
          <div style={styles.metaRow}>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnPrimary}>
                <FileText size={14} />
                <span>Executive Dossier</span>
              </a>
            )}
            <a href="#inquire" style={styles.btnSec}>Consult / Inquire</a>
            {location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#6366f1', marginLeft: '12px' }}>
                <MapPin size={14} />
                <span>{location}</span>
              </div>
            )}
          </div>
        </header>

        {/* METRICS SHOWCASE */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>01 // Value Creation Metrics</div>
          <div style={styles.metricsGrid}>
            {((corporateStats && Array.isArray(corporateStats) && corporateStats.length > 0)
              ? corporateStats.slice(0, 3)
              : [
                  { value: "$10M+", label: "ARR Shipped & Scaled" },
                  { value: "500k+", label: "Active Platform Users" },
                  { value: "15+", label: "SaaS Products Shipped" }
                ]
            ).map((st, idx) => {
              let MetricIcon = TrendingUp;
              if (idx === 1) MetricIcon = Users;
              if (idx === 2) MetricIcon = Zap;
              return (
                <div key={idx} style={styles.metricCard}>
                  <MetricIcon size={24} style={{ color: '#6366f1', marginBottom: '12px' }} />
                  <div style={styles.metricValue}>{st.value}</div>
                  <div style={styles.metricLabel}>{st.label}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* BIO & CAPABILITIES OVERVIEW */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>02 // About the Founder</div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: profileImage ? '220px 1fr' : '1fr',
            gap: '32px',
            alignItems: 'start',
            marginBottom: '40px'
          }}>
            {profileImage && (
              <img 
                src={profileImage} 
                alt={name} 
                style={{ 
                  width: '220px', 
                  height: '220px', 
                  borderRadius: '12px', 
                  objectFit: 'cover',
                  border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0,0,0,0.08)'}`
                }} 
              />
            )}
            <div>
              <p style={{ 
                fontSize: '16px', 
                lineHeight: 1.6, 
                color: isDarkMode ? '#d1d5db' : '#374151', 
                margin: '0 0 24px 0' 
              }}>
                {bio || 'Pioneering technical operations and enterprise product architectures.'}
              </p>
              
              {skills && skills.length > 0 && (
                <div>
                  <h4 style={{ 
                    fontSize: '13px', 
                    fontWeight: 700, 
                    color: isDarkMode ? '#ffffff' : '#111827', 
                    marginBottom: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Core Areas of Influence
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {skills.flatMap(s => s.tags).slice(0, 8).map((tag, idx) => (
                      <span 
                        key={idx} 
                        style={{
                          fontSize: '12px',
                          background: isDarkMode ? 'rgba(99, 102, 241, 0.05)' : '#f3f4f6',
                          color: '#6366f1',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          border: '1px solid rgba(99, 102, 241, 0.1)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>03 // Career Chronology</div>
          <div style={styles.timeline}>
            <div style={styles.timelineItem}>
              <div style={styles.timelineDot}></div>
              <h3 style={styles.roleTitle}>SaaS Founder & Chief Technical Architect</h3>
              <div style={styles.roleCompany}>CodeFolio Labs (2022 - Present)</div>
              <p style={{ fontSize: '14px', color: isDarkMode ? '#9ca3af' : '#4b5563', margin: 0 }}>
                Steering software product deliveries, scaling high-throughput engineering workflows, and integrating modern full-stack architectures.
              </p>
            </div>
            <div style={styles.timelineItem}>
              <div style={styles.timelineDot}></div>
              <h3 style={styles.roleTitle}>Co-Founder & VP of Engineering</h3>
              <div style={styles.roleCompany}>Apex Commerce Solutions (2019 - 2022)</div>
              <p style={{ fontSize: '14px', color: isDarkMode ? '#9ca3af' : '#4b5563', margin: 0 }}>
                Scaled the system infrastructure to support 2M+ transactions, orchestrating clean API development and parallel database provisions.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionTitle}>04 // SaaS Product Suites</div>
            <div style={styles.projectsGrid}>
              {projects.map((proj) => (
                <div 
                  key={proj._id} 
                  style={styles.projectCard}
                  className="founder-smooth-card"
                >
                  <div style={styles.projImgBox}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#666', fontFamily: 'monospace' }}>[SaaS_Live_Preview]</span>
                    )}
                  </div>
                  
                  <div style={styles.projInfoBlock}>
                    <h3 style={styles.projTitle}>{proj.title}</h3>
                    <p style={styles.projBody}>{proj.description}</p>
                    
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {proj.techStack.slice(0, 3).map((tech, i) => (
                          <span 
                            key={i} 
                            style={{
                              fontSize: '10px',
                              background: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : '#f3f4f6',
                              color: '#6366f1',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              border: '1px solid rgba(99, 102, 241, 0.15)',
                            }}
                          >
                            {tech}
                          </span>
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
                          <span>Launch SaaS</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TESTIMONIALS SECTION */}
        <section style={styles.section}>
          <div style={styles.sectionTitle}>05 // Founder Testimonials</div>
          <div style={styles.testimonialsGrid}>
            <div style={styles.testimonialCard}>
              <div style={{ display: 'flex', gap: '2px', color: '#fbbf24', marginBottom: '8px' }}>
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
              </div>
              <p style={styles.testimonialQuote}>
                "An outstanding technology leader. Shipped our modular SaaS platform in weeks with flawless database architectures."
              </p>
              <div style={styles.testimonialAuthor}>
                <div style={styles.authorAvatar}>SH</div>
                <div>
                  <div style={styles.authorName}>Sarah Jenkins</div>
                  <div style={styles.authorTitle}>CEO, Helix Commerce</div>
                </div>
              </div>
            </div>
            <div style={styles.testimonialCard}>
              <div style={{ display: 'flex', gap: '2px', color: '#fbbf24', marginBottom: '8px' }}>
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
                <Star size={14} fill="#fbbf24" />
              </div>
              <p style={styles.testimonialQuote}>
                "The engineering execution was exceptionally clean. Shipped robust core code with dynamic reordering systems."
              </p>
              <div style={styles.testimonialAuthor}>
                <div style={styles.authorAvatar}>MK</div>
                <div>
                  <div style={styles.authorName}>Marcus Vance</div>
                  <div style={styles.authorTitle}>VP of Product, CloudScale</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECURE COMMENT BLOCK */}
        <section id="inquire" style={styles.section}>
          <div style={styles.sectionTitle}>06 // Enterprise Inquiries</div>
          {status.text && (
            <div style={{
              padding: '12px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#6366f1' : '#ef4444'}`,
              color: status.type === 'success' ? '#6366f1' : '#ef4444',
              fontFamily: 'monospace',
              background: status.type === 'success' ? 'rgba(99, 102, 241, 0.05)' : 'rgba(239, 68, 68, 0.05)',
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
              <label style={styles.label}>Message Stream (Briefing)</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'Dispatched Alerts...' : 'Transmit Partner Inquiries'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Founder'}. SaaS platform ecosystems.</span>
          <span style={{ 
            background: isDarkMode ? '#111827' : '#f3f4f6', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            border: `1px solid ${isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
            fontSize: '11px',
            fontWeight: 600,
          }}>
            👁️ Page viewed {userData.views || 0} times
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CorporateSaaSFounder;
