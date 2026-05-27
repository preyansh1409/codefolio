import React from 'react';
import { Globe, MapPin, FileText, ChevronRight, MessageSquare, Database } from 'lucide-react';
import Github from '../../icons/Github';

const MinimalNotion = ({ userData, projects, isDarkMode }) => {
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
        setStatus({ type: 'success', text: '✔ Page comment successfully added to workspace database!' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Failed to edit page content.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Database error: Server unreachable.' });
    } finally {
      setLoading(false);
    }
  };

  // Notion pastel label color generator based on text hash
  const getNotionTagStyle = (text) => {
    const colors = [
      { bg: 'rgba(235, 87, 87, 0.1)', color: '#eb5757' },
      { bg: 'rgba(242, 201, 76, 0.15)', color: '#dfab00' },
      { bg: 'rgba(39, 174, 96, 0.1)', color: '#27ae60' },
      { bg: 'rgba(47, 128, 237, 0.1)', color: '#2f80ed' },
      { bg: 'rgba(155, 81, 224, 0.1)', color: '#9b51e0' },
      { bg: 'rgba(242, 153, 74, 0.1)', color: '#f2994a' },
    ];
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = text.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  // Notion styling tokens
  const styles = {
    container: {
      background: isDarkMode ? '#191919' : '#ffffff',
      color: isDarkMode ? '#rgba(255,255,255,0.9)' : '#37352f',
      minHeight: '100vh',
      fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, "Apple Color Emoji", Arial, sans-serif',
      padding: '0 0 100px 0',
      transition: 'background-color 0.2s ease',
    },
    coverBlock: {
      height: '240px',
      background: isDarkMode 
        ? 'linear-gradient(135deg, #2e2a3f 0%, #1e293b 100%)' 
        : 'linear-gradient(135deg, #f7f5f0 0%, #e2e8f0 100%)',
      width: '100%',
      position: 'relative',
    },
    wrapper: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '0 24px',
      position: 'relative',
    },
    avatarWrapper: {
      position: 'relative',
      marginTop: '-60px',
      marginBottom: '24px',
      display: 'inline-block',
    },
    avatar: {
      width: '100px',
      height: '100px',
      borderRadius: '24px',
      objectFit: 'cover',
      border: `4px solid ${isDarkMode ? '#191919' : '#ffffff'}`,
      background: isDarkMode ? '#191919' : '#ffffff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    },
    pageEmoji: {
      fontSize: '78px',
      position: 'absolute',
      top: '-45px',
      left: '0',
    },
    title: {
      fontSize: '40px',
      fontWeight: 700,
      color: isDarkMode ? '#ffffff' : '#37352f',
      letterSpacing: '-0.02em',
      margin: '0 0 12px 0',
    },
    tagline: {
      fontSize: '16px',
      color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#6b7280',
      lineHeight: 1.5,
      margin: '0 0 24px 0',
    },
    metaBlock: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '16px',
      alignItems: 'center',
      marginBottom: '40px',
      fontSize: '14px',
      color: isDarkMode ? 'rgba(255,255,255,0.5)' : '#6b7280',
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    btnResume: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      color: isDarkMode ? '#ffffff' : '#37352f',
      background: isDarkMode ? '#2f2f2f' : '#f1f1ef',
      padding: '6px 12px',
      borderRadius: '6px',
      textDecoration: 'none',
      fontWeight: 500,
      fontSize: '13px',
      border: `1px solid ${isDarkMode ? '#3f3f3f' : '#e1e1e0'}`,
    },
    section: {
      marginBottom: '48px',
      textAlign: 'left',
    },
    sectionHead: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '20px',
      fontWeight: 600,
      color: isDarkMode ? '#ffffff' : '#37352f',
      borderBottom: `1px solid ${isDarkMode ? '#2f2f2f' : '#e1e1e0'}`,
      paddingBottom: '8px',
      marginBottom: '20px',
    },
    bioText: {
      fontSize: '15px',
      lineHeight: 1.6,
      color: isDarkMode ? 'rgba(255,255,255,0.75)' : '#37352f',
      margin: 0,
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px',
    },
    skillCard: {
      border: `1px solid ${isDarkMode ? '#2f2f2f' : '#e1e1e0'}`,
      background: isDarkMode ? '#202020' : '#fbfbfa',
      padding: '16px',
      borderRadius: '8px',
    },
    skillTitle: {
      fontSize: '14px',
      fontWeight: 600,
      marginBottom: '12px',
      color: isDarkMode ? '#ffffff' : '#37352f',
    },
    tagList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
      padding: 0,
      margin: 0,
      listStyle: 'none',
    },
    notionPill: {
      fontSize: '12px',
      fontWeight: 500,
      padding: '2px 8px',
      borderRadius: '4px',
    },
    projectsGallery: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '20px',
    },
    projectCard: {
      border: `1px solid ${isDarkMode ? '#2f2f2f' : '#e1e1e0'}`,
      background: isDarkMode ? '#202020' : '#ffffff',
      borderRadius: '8px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
    },
    projectImgContainer: {
      height: '150px',
      background: isDarkMode ? '#2f2f2f' : '#f1f1ef',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: `1px solid ${isDarkMode ? '#2f2f2f' : '#e1e1e0'}`,
    },
    projectImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    projectInfo: {
      padding: '18px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      flex: 1,
    },
    projectTitle: {
      fontSize: '15px',
      fontWeight: 600,
      margin: 0,
      color: isDarkMode ? '#ffffff' : '#37352f',
    },
    projectDesc: {
      fontSize: '13px',
      color: isDarkMode ? 'rgba(255,255,255,0.6)' : '#6b7280',
      lineHeight: 1.4,
      margin: 0,
    },
    projectLinks: {
      display: 'flex',
      gap: '12px',
      marginTop: 'auto',
      paddingTop: '8px',
    },
    projectLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '12px',
      color: isDarkMode ? '#ffffff' : '#37352f',
      textDecoration: 'none',
      fontWeight: 500,
    },
    formGroup: {
      marginBottom: '16px',
    },
    label: {
      display: 'block',
      fontSize: '12px',
      fontWeight: 600,
      color: isDarkMode ? 'rgba(255,255,255,0.5)' : '#6b7280',
      marginBottom: '6px',
    },
    input: {
      width: '100%',
      padding: '10px',
      borderRadius: '6px',
      border: `1px solid ${isDarkMode ? '#3f3f3f' : '#cbd5e1'}`,
      background: isDarkMode ? '#2f2f2f' : '#ffffff',
      color: isDarkMode ? '#ffffff' : '#37352f',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    btnSubmit: {
      width: '100%',
      background: isDarkMode ? '#2f2f2f' : '#37352f',
      color: '#ffffff',
      border: `1px solid ${isDarkMode ? '#3f3f3f' : '#37352f'}`,
      padding: '12px',
      borderRadius: '6px',
      fontWeight: 600,
      cursor: 'pointer',
      fontSize: '14px',
    },
    footer: {
      borderTop: `1px solid ${isDarkMode ? '#2f2f2f' : '#e1e1e0'}`,
      paddingTop: '32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '12px',
      color: isDarkMode ? 'rgba(255,255,255,0.4)' : '#86868b',
    },
  };

  return (
    <div style={styles.container}>
      
      {/* Dynamic cover banner block */}
      <div style={styles.coverBlock}></div>

      {/* Notion style hover transitions */}
      <style>{`
        .notion-smooth-card {
          transition: background-color 0.2s ease, border-color 0.2s ease !important;
        }
        .notion-smooth-card:hover {
          background-color: ${isDarkMode ? '#2a2a2a' : '#f8f8f7'} !important;
          border-color: ${isDarkMode ? '#3f3f3f' : '#cbd5e1'} !important;
        }
      `}</style>

      <div style={styles.wrapper}>
        
        {/* Floating Cover Avatar */}
        <div style={styles.avatarWrapper}>
          {profileImage ? (
            <img src={profileImage} alt={name} style={styles.avatar} />
          ) : (
            <span style={styles.pageEmoji}>💻</span>
          )}
        </div>

        {/* PAGE META */}
        <header style={{ marginBottom: '40px' }}>
          <h1 style={styles.title}>{name || 'Developer Workspace'}</h1>
          <p style={styles.tagline}>{tagline || 'Modular workspace configurations.'}</p>
          
          <div style={styles.metaBlock}>
            {location && (
              <div style={styles.metaItem}>
                <MapPin size={14} />
                <span>{location}</span>
              </div>
            )}
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" style={styles.btnResume}>
                <FileText size={14} />
                <span>workspace_brief.pdf</span>
              </a>
            )}
          </div>
        </header>

        {/* BIO SECTION */}
        <section style={styles.section}>
          <div style={styles.sectionHead}>
            <ChevronRight size={18} style={{ color: '#6b7280' }} />
            <span>Readme.md</span>
          </div>
          <p style={styles.bioText}>{bio || 'Welcome to my Notion page workspace.'}</p>
        </section>

        {/* SKILLS MULTI-SELECT PILLS */}
        {skills && skills.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionHead}>
              <Database size={18} style={{ color: '#6b7280' }} />
              <span>Workspace Properties</span>
            </div>
            <div style={styles.skillsGrid}>
              {skills.map((skill, idx) => (
                <div key={idx} style={styles.skillCard}>
                  <h3 style={styles.skillTitle}>{skill.category}</h3>
                  <ul style={styles.tagList}>
                    {skill.tags.map((tag, tIdx) => {
                      const colors = getNotionTagStyle(tag);
                      return (
                        <li 
                          key={tIdx} 
                          style={{
                            ...styles.notionPill,
                            background: colors.bg,
                            color: colors.color,
                          }}
                        >
                          {tag}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionHead}>
              <ChevronRight size={18} style={{ color: '#6b7280' }} />
              <span>Gallery View (Projects)</span>
            </div>
            <div style={styles.projectsGallery}>
              {projects.map((proj) => (
                <div 
                  key={proj._id} 
                  style={styles.projectCard}
                  className="notion-smooth-card"
                >
                  <div style={styles.projectImgContainer}>
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} style={styles.projectImg} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#666', fontFamily: 'monospace' }}>[no_deployment_preview]</span>
                    )}
                  </div>
                  
                  <div style={styles.projectInfo}>
                    <h3 style={styles.projectTitle}>{proj.title}</h3>
                    <p style={styles.projectDesc}>{proj.description}</p>
                    
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div style={styles.tagList}>
                        {proj.techStack.map((tech, i) => {
                          const colors = getNotionTagStyle(tech);
                          return (
                            <span 
                              key={i} 
                              style={{ 
                                ...styles.notionPill, 
                                fontSize: '10px',
                                background: colors.bg,
                                color: colors.color,
                              }}
                            >
                              {tech}
                            </span>
                          );
                        })}
                      </div>
                    )}
                    
                    <div style={styles.projectLinks}>
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" style={styles.projectLink}>
                          <Github size={13} />
                          <span>Code</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" style={styles.projectLink}>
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

        {/* SECURE COMMENT BLOCK */}
        <section style={styles.section}>
          <div style={styles.sectionHead}>
            <MessageSquare size={18} style={{ color: '#6b7280' }} />
            <span>Discussion / Comments</span>
          </div>
          {status.text && (
            <div style={{
              padding: '12px 14px',
              borderRadius: '6px',
              fontSize: '13px',
              marginBottom: '20px',
              border: `1px solid ${status.type === 'success' ? '#27ae60' : '#eb5757'}`,
              color: status.type === 'success' ? '#27ae60' : '#eb5757',
              fontFamily: 'monospace',
              background: status.type === 'success' ? 'rgba(39, 174, 96, 0.05)' : 'rgba(235, 87, 87, 0.05)',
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
              <label style={styles.label}>Sender Electronic Mail</label>
              <input 
                type="email" 
                required 
                style={styles.input}
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Comment text</label>
              <textarea 
                required 
                rows="4" 
                style={{ ...styles.input, resize: 'none' }}
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} style={styles.btnSubmit}>
              {loading ? 'Posting...' : 'Post Comment to Page'}
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© {new Date().getFullYear()} {name || 'Notion'}. Created with Notion layout engines.</span>
          <span style={{ 
            background: isDarkMode ? '#202020' : '#f1f1ef', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            border: `1px solid ${isDarkMode ? '#2f2f2f' : '#e1e1e0'}`,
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

export default MinimalNotion;
