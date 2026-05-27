import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Loader, Copy, Check, Download } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import MinimalApple from '../components/templates/minimalist/MinimalApple';
import MinimalVercel from '../components/templates/minimalist/MinimalVercel';
import MinimalLinear from '../components/templates/minimalist/MinimalLinear';
import MinimalNotion from '../components/templates/minimalist/MinimalNotion';
import MinimalMonochrome from '../components/templates/minimalist/MinimalMonochrome';
import CorporateSaaS from '../components/templates/corporate/CorporateSaaS';
import CorporateSaaSFounder from '../components/templates/corporate/CorporateSaaSFounder';
import CorporateEnterprise from '../components/templates/corporate/CorporateEnterprise';
import CorporateLinkedIn from '../components/templates/corporate/CorporateLinkedIn';
import CorporateCA from '../components/templates/corporate/CorporateCA';
import CyberpunkNeon from '../components/templates/cyberpunk/CyberpunkNeon';
import CyberpunkTerminal from '../components/templates/cyberpunk/CyberpunkTerminal';
import CyberpunkMatrix from '../components/templates/cyberpunk/CyberpunkMatrix';
import CyberpunkRedHacker from '../components/templates/cyberpunk/CyberpunkRedHacker';
import CyberpunkDigitalGrid from '../components/templates/cyberpunk/CyberpunkDigitalGrid';

// TEMPLATE MAP OBJECT DECLARATION FOR DYNAMIC PORTFOLIO RENDERING
const templateMap = {
  minimal: MinimalApple, // default fallback
  cyberpunk: CyberpunkNeon, // default fallback
  'minimal-apple': MinimalApple,
  'minimal-vercel': MinimalVercel,
  'minimal-linear': MinimalLinear,
  'minimal-notion': MinimalNotion,
  'minimal-monochrome': MinimalMonochrome,
  'corporate-saas': CorporateSaaS,
  'corporate-saas-founder': CorporateSaaSFounder,
  'corporate-enterprise': CorporateEnterprise,
  'corporate-linkedin': CorporateLinkedIn,
  'corporate-ca': CorporateCA,
  'cyberpunk-neon': CyberpunkNeon,
  'cyberpunk-terminal': CyberpunkTerminal,
  'cyberpunk-matrix': CyberpunkMatrix,
  'cyberpunk-red-hacker': CyberpunkRedHacker,
  'cyberpunk-digital-grid': CyberpunkDigitalGrid
};

const Portfolio = () => {
  const { username } = useParams();
  const [userData, setUserData] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isNotPublished, setIsNotPublished] = useState(false);

  useEffect(() => {
    const fetchPortfolioDetails = async () => {
      setLoading(true);
      setError('');
      setIsNotPublished(false);
      try {
        const response = await fetch(`http://localhost:5000/api/auth/portfolio/${username}`);
        const data = await response.json();
        
        if (data.success) {
          // Transform skills from object to array if it is an object
          let transformedSkills = data.user.skills;
          if (data.user.skills && !Array.isArray(data.user.skills)) {
            transformedSkills = [];
             const isCorporateUser = data.user.selectedTemplate && data.user.selectedTemplate.startsWith('corporate');
             const categoryNames = isCorporateUser ? {
               frontend: 'Indirect Taxation',
               backend: 'Direct Taxation',
               database: 'Audit & Assurance',
               devops: 'Financial Advisory',
               mobile: 'Corporate Laws & FEMA',
               security: 'Internal Control Audit',
               ai: 'Risk & Strategy Advisory'
             } : {
               frontend: 'Frontend',
               backend: 'Backend',
               database: 'Databases',
               devops: 'Cloud & DevOps',
               mobile: 'Mobile',
               security: 'Security',
               ai: 'AI Integration'
             };

             Object.keys(data.user.skills).forEach(key => {
               const tags = data.user.skills[key];
               if (tags && Array.isArray(tags) && tags.length > 0) {
                 // Map key using the dynamic categoryNames dictionary, fallback to key itself
                 const categoryName = categoryNames[key] || key;
                 transformedSkills.push({
                   category: categoryName,
                   tags: tags
                 });
               }
             });
          }

          setUserData({
            ...data.user,
            skills: transformedSkills
          });
          setProjects(data.projects || []);

          // CLIENT-SIDE SEO ENGINE OPTIMIZATIONS
          document.title = `${data.user.name} | Professional Developer Showcase & Projects`;

          let metaDesc = document.querySelector('meta[name="description"]');
          if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.setAttribute('name', 'description');
            document.head.appendChild(metaDesc);
          }
          metaDesc.setAttribute('content', data.user.bio || `Explore ${data.user.name}'s professional projects, frontend/backend stack skillsets, and code repository showpieces.`);
        } else {
          setError(data.message || 'Developer portfolio not found');
          if (data.isNotPublished) {
            setIsNotPublished(true);
          }
        }
      } catch (err) {
        console.error('Error fetching public portfolio:', err);
        setError('Network error: Unable to load developer space.');
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchPortfolioDetails();
    }
  }, [username]);

  if (loading) {
    return (
      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto', 
        padding: '60px 20px', 
        color: '#f8fafc',
        fontFamily: 'system-ui, sans-serif'
      }}>
        {/* Inject pulse animation inside temporary style scope */}
        <style>{`
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 0.3; }
            100% { opacity: 0.6; }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .skeleton-pulse {
            animation: pulse 1.5s ease-in-out infinite;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 8px;
          }
        `}</style>

        {/* Custom floating header spacer */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '40px' }}>
          <div className="skeleton-pulse" style={{ width: '160px', height: '34px', borderRadius: '50px' }} />
        </div>

        {/* HERO SECTION PULSE SKELETON */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '60px' }}>
          <div className="skeleton-pulse" style={{ width: '100px', height: '100px', borderRadius: '50%', marginBottom: '24px' }} />
          <div className="skeleton-pulse" style={{ width: '240px', height: '30px', marginBottom: '12px' }} />
          <div className="skeleton-pulse" style={{ width: '170px', height: '16px', marginBottom: '16px' }} />
          <div className="skeleton-pulse" style={{ width: '80px', height: '14px', marginBottom: '24px' }} />
          <div className="skeleton-pulse" style={{ width: '80%', height: '14px', marginBottom: '8px' }} />
          <div className="skeleton-pulse" style={{ width: '60%', height: '14px', marginBottom: '32px' }} />
          <div className="skeleton-pulse" style={{ width: '160px', height: '40px', borderRadius: '6px' }} />
        </div>

        {/* SKILLS CONTAINER SKELETON */}
        <div style={{ marginBottom: '50px' }}>
          <div className="skeleton-pulse" style={{ width: '110px', height: '22px', marginBottom: '20px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton-pulse" style={{ height: '120px', padding: '16px', boxSizing: 'border-box' }}>
                <div className="skeleton-pulse" style={{ width: '70px', height: '14px', background: 'rgba(255,255,255,0.08)', marginBottom: '12px' }} />
                <div className="skeleton-pulse" style={{ width: '90%', height: '10px', background: 'rgba(255,255,255,0.04)', marginBottom: '8px' }} />
                <div className="skeleton-pulse" style={{ width: '75%', height: '10px', background: 'rgba(255,255,255,0.04)' }} />
              </div>
            ))}
          </div>
        </div>

        {/* SELECTED SHOWCASES SKELETON */}
        <div>
          <div className="skeleton-pulse" style={{ width: '140px', height: '22px', marginBottom: '20px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[1, 2].map((i) => (
              <div key={i} className="skeleton-pulse" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.03)', boxSizing: 'border-box' }}>
                <div className="skeleton-pulse" style={{ width: '150px', height: '100px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)' }} />
                <div style={{ flexGrow: 1, minWidth: '200px' }}>
                  <div className="skeleton-pulse" style={{ width: '180px', height: '18px', marginBottom: '12px' }} />
                  <div className="skeleton-pulse" style={{ width: '95%', height: '11px', marginBottom: '8px' }} />
                  <div className="skeleton-pulse" style={{ width: '80%', height: '11px', marginBottom: '16px' }} />
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                    <div className="skeleton-pulse" style={{ width: '55px', height: '20px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)' }} />
                    <div className="skeleton-pulse" style={{ width: '45px', height: '20px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)' }} />
                    <div className="skeleton-pulse" style={{ width: '65px', height: '20px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div className="skeleton-pulse" style={{ width: '90px', height: '12px' }} />
                    <div className="skeleton-pulse" style={{ width: '90px', height: '12px' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sync Status Banner */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#64748b', fontSize: '13px', marginTop: '40px' }}>
          <Loader size={16} style={{ animation: 'spin 1.5s linear infinite', color: '#3b82f6' }} />
          <span>Compiling developer workspace layout...</span>
        </div>
      </div>
    );
  }

  if (isNotPublished) {
    return (
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#070a13',
        color: '#f8fafc',
        padding: '20px',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Neon accent glowing background spotlights */}
        <div style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 0,
          pointerEvents: 'none'
        }}></div>

        <div style={{ 
          zIndex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          background: 'rgba(30, 41, 59, 0.4)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '40px 30px',
          borderRadius: '24px',
          maxWidth: '500px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3), 0 0 50px rgba(99, 102, 241, 0.1)'
        }}>
          <div style={{ 
            fontSize: '52px', 
            marginBottom: '20px',
          }}>
            ✨
          </div>
          
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 800, 
            color: '#f8fafc', 
            marginBottom: '16px', 
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #a5b4fc 0%, #818cf8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Portfolio Space Under Construction
          </h2>

          <p style={{ 
            fontSize: '15px', 
            color: '#94a3b8', 
            lineHeight: 1.6, 
            marginBottom: '30px'
          }}>
            Welcome! The owner of this space has not published their portfolio yet. 
            <br />
            <strong style={{ color: '#818cf8', display: 'block', marginTop: '10px' }}>
              Please select a theme and proceed to publish your live site.
            </strong>
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link 
              to="/visual-builder" 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)', 
                color: '#fff', 
                padding: '12px 24px', 
                borderRadius: '50px', 
                textDecoration: 'none', 
                fontWeight: 700,
                fontSize: '13.5px',
                boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)',
                transition: 'all 0.2s ease'
              }}
            >
              <Sparkles size={14} />
              <span>Select Theme &amp; Build</span>
            </Link>
            
            <Link 
              to="/" 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                background: 'rgba(255, 255, 255, 0.05)', 
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#94a3b8', 
                padding: '12px 24px', 
                borderRadius: '50px', 
                textDecoration: 'none', 
                fontWeight: 700,
                fontSize: '13.5px',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Back to Hub</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div style={{ 
        display: 'flex', 
        minHeight: '100vh', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        background: '#090d16', 
        color: '#f8fafc', 
        padding: '20px', 
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glowing background radial spot */}
        <div style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, rgba(0,0,0,0) 70%)',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 0,
          pointerEvents: 'none'
        }}></div>

        <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Neon gradient 404 header */}
          <div style={{ 
            fontSize: '120px', 
            fontWeight: 900, 
            lineHeight: 1, 
            color: 'transparent',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            backgroundImage: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
            letterSpacing: '-0.05em',
            marginBottom: '20px',
            textShadow: '0 0 40px rgba(239, 68, 68, 0.2)'
          }}>
            404
          </div>

          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#f8fafc', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Portfolio Not Found
          </h2>

          <p style={{ 
            maxWidth: '460px', 
            fontSize: '15px', 
            color: '#94a3b8', 
            lineHeight: 1.6, 
            marginBottom: '36px',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            padding: '16px 24px',
            borderRadius: '12px'
          }}>
            The developer workspace for <strong style={{ color: '#f97316' }}>{username}</strong> could not be found. The handle may be unregistered or spelling might have a typo.
          </p>

          <Link 
            to="/" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '10px', 
              background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)', 
              color: '#fff', 
              padding: '14px 30px', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              fontWeight: 700,
              fontSize: '14px',
              boxShadow: '0 10px 25px rgba(239, 68, 68, 0.25)',
              transition: 'all 0.3s ease'
            }}
          >
            <ArrowLeft size={16} />
            <span>Return to CodeFolio Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  // DYNAMIC PORTFOLIO LAYOUT SELECTION
  const activeTemplateName = userData.selectedTemplate || 'minimal';
  const ActiveLayoutComponent = templateMap[activeTemplateName] || MinimalApple;

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Dynamic print-media style injections for premium searchable PDF exports */}
      <style>{`
        @media print {
          #floating-portfolio-header {
            display: none !important;
          }
          body {
            background: #ffffff !important;
            color: #111111 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          button, form, .btn-minimal-resume {
            display: none !important;
          }
          .minimal-layout {
            background: #ffffff !important;
            color: #111111 !important;
            padding: 0 !important;
          }
        }
      `}</style>
      
      {/* REACT HELMET DYNAMIC SEO & OPEN GRAPH INJECTION */}
      <Helmet>
        {/* Basic Title & Meta */}
        <title>{`${userData.name} | Developer Portfolio & Code Showcase`}</title>
        <meta name="description" content={userData.bio || `Explore ${userData.name}'s professional developer projects, stack skills, and code showpieces.`} />
        
        {/* Open Graph / Facebook Social Tags */}
        <meta property="og:title" content={`${userData.name} | Developer Portfolio & Showcase`} />
        <meta property="og:description" content={userData.bio || `Check out my software projects, tools, and technical skillsets.`} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={window.location.href} />
        {userData.profileImage && <meta property="og:image" content={userData.profileImage} />}
        <meta property="og:profile:first_name" content={userData.name?.split(' ')[0] || ''} />
        <meta property="og:profile:username" content={userData.username || ''} />

        {/* Twitter Card Social Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${userData.name} | Developer Portfolio & Showcase`} />
        <meta name="twitter:description" content={userData.bio || `Check out my software projects, tools, and technical skillsets.`} />
        {userData.profileImage && <meta name="twitter:image" content={userData.profileImage} />}
      </Helmet>

      {/* SEPARATE FLOATING BACK TO HUB BUTTON */}
      <Link 
        to="/" 
        style={{ 
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1001,
          background: 'rgba(99, 102, 241, 0.15)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          color: '#818cf8', 
          textDecoration: 'none', 
          fontSize: '11px', 
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          borderRadius: '50px',
          padding: '8px 16px',
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.15)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(99, 102, 241, 0.25)';
          e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)';
          e.currentTarget.style.color = '#a5b4fc';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(99, 102, 241, 0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)';
          e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
          e.currentTarget.style.color = '#818cf8';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.15)';
        }}
      >
        <ArrowLeft size={13} />
        <span>Back</span>
      </Link>

      {/* GLOWING FLOATING VISITOR UTILITIES HEADER (Centered) */}
      <div 
        id="floating-portfolio-header"
        style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '50px',
          padding: '8px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <Sparkles size={12} />
          <span>{activeTemplateName} layout active</span>
        </div>
        <div style={{ width: '1px', height: '14px', background: 'rgba(255, 255, 255, 0.15)' }}></div>
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          title="Toggle Light / Dark Mode"
          style={{
            background: 'transparent',
            border: 'none',
            color: isDarkMode ? '#fbbf24' : '#94a3b8',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            transition: 'all 0.2s',
          }}
        >
          {isDarkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          )}
        </button>
        <div style={{ width: '1px', height: '14px', background: 'rgba(255, 255, 255, 0.15)' }}></div>
        <button
          id="share-portfolio-btn"
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
          }}
          title="Copy portfolio link"
          style={{
            background: copied ? 'rgba(52, 211, 153, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${copied ? 'rgba(52, 211, 153, 0.4)' : 'rgba(255, 255, 255, 0.1)'}`,
            borderRadius: '50px',
            padding: '4px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            fontSize: '11px',
            fontWeight: 700,
            color: copied ? '#34d399' : '#94a3b8',
            transition: 'all 0.25s ease',
            whiteSpace: 'nowrap',
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? 'Copied!' : 'Share'}</span>
        </button>
        <div style={{ width: '1px', height: '14px', background: 'rgba(255, 255, 255, 0.15)' }}></div>
        <button
          onClick={() => window.print()}
          title="Export Portfolio as PDF"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '50px',
            padding: '4px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            fontSize: '11px',
            fontWeight: 700,
            color: '#94a3b8',
            transition: 'all 0.25s ease',
            whiteSpace: 'nowrap',
          }}
        >
          <Download size={12} />
          <span>PDF</span>
        </button>
      </div>

      {/* RENDER DYNAMIC ACTIVE PORTFOLIO VIEW */}
      <ActiveLayoutComponent userData={userData} projects={projects} isDarkMode={isDarkMode} />
      
    </div>
  );
};

export default Portfolio;
