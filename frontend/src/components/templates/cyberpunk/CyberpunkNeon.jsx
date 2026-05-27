import React, { useState, useEffect, useRef } from 'react';
import { Globe, MapPin, FileText, Terminal, ShieldAlert } from 'lucide-react';
import Github from '../../icons/Github';

const CyberpunkNeon = ({ userData, projects }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills, contactInfo } = userData;

  const normalizeProfileUrl = (rawUrl, provider) => {
    if (!rawUrl || !rawUrl.trim()) return '';
    const value = rawUrl.trim();
    if (/^https?:\/\//i.test(value)) return value;
    if (provider === 'linkedin') {
      return `https://www.linkedin.com/${value.replace(/^\/+/, '')}`;
    }
    if (provider === 'github') {
      return `https://github.com/${value.replace(/^@/, '').replace(/^\/+/, '')}`;
    }
    return value;
  };

  const cyberTimelineItems = skills?._cyberExperience || [
    {
      year: "2023 – Present",
      role: "SENIOR AI/ML ENGINEER",
      company: "TATA CONSULTANCY SERVICES · MUMBAI",
      bullets: [
        "Architected end-to-end ML pipelines processing 500M+ events per day for Tata's retail analytics division",
        "Reduced model inference latency by 68% via quantisation and TensorRT optimisation",
        "Led a team of 6 ML engineers; introduced MLOps best practices, cutting deployment time from weeks to hours"
      ]
    },
    {
      year: "2021 – 2023",
      role: "ML ENGINEER",
      company: "ZERODHA TECH · BENGALURU",
      bullets: [
        "Built real-time fraud detection model with 99.3% precision on 10M daily transactions",
        "Developed NLP pipeline for automated market commentary generation using GPT-3 fine-tuning",
        "Deployed models on AWS SageMaker with auto-scaling for peak trading hours"
      ]
    },
    {
      year: "2020 – 2021",
      role: "DATA SCIENTIST",
      company: "FLIPKART INTERNET · BENGALURU",
      bullets: [
        "Improved product recommendation CTR by 22% using a hybrid collaborative + content-based model",
        "Created A/B testing infrastructure used across 5 product teams to evaluate ML experiments"
      ]
    }
  ];

  const cyberContactInfo = {
    email: contactInfo?.email || skills?._cyberContact?.email || "cyberpunk@codespace.dev",
    linkedin: contactInfo?.linkedin || skills?._cyberContact?.linkedin || "in/cyberpunk-ml",
    github: contactInfo?.github || skills?._cyberContact?.github || "@cyberpunk-ai",
    huggingface: skills?._cyberContact?.huggingface || "cyberpunk",
    status: skills?._cyberContact?.status || "BASED IN NEO-TOKYO, GRID SECTION 9 · AVAILABLE GLOBALLY · RESPONSE WITHIN 24HRS"
  };

  const linkedinUrl = normalizeProfileUrl(cyberContactInfo.linkedin, 'linkedin');
  const githubUrl = normalizeProfileUrl(cyberContactInfo.github, 'github');

  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorMessage, setVisitorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [showContactForm, setShowContactForm] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Dynamic high-tech cursor chase logic
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    
    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx - 3}px`;
        dotRef.current.style.top = `${my - 3}px`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;
    const animRing = () => {
      rx += (mx - rx - 14) * 0.14;
      ry += (my - ry - 14) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      animationFrameId = requestAnimationFrame(animRing);
    };
    animRing();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // IntersectionObserver scroll transition activation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const fadeElements = document.querySelectorAll('.fade-in-cyber');
    fadeElements.forEach((el) => observer.observe(el));

    return () => {
      fadeElements.forEach((el) => observer.unobserve(el));
    };
  }, [projects, skills]);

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
        setStatus({ type: 'success', text: '>> PACKET ROUTED SUCCESSFULLY. UPLINK STABLE.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || '>> SECURE ROUTER SHIELD BLOCKED TRANSMISSION.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: '>> SYS_NETWORK_FAIL: PACKET LOST IN NEURAL MATRIX.' });
    } finally {
      setLoading(false);
    }
  };

  // Helper to extract category icon based on category name
  const getCategoryIcon = (categoryName) => {
    const nameLower = categoryName.toLowerCase();
    if (nameLower.includes('front') || nameLower.includes('ui') || nameLower.includes('web')) return '👁️';
    if (nameLower.includes('back') || nameLower.includes('service') || nameLower.includes('server')) return '🧠';
    if (nameLower.includes('database') || nameLower.includes('data') || nameLower.includes('sql')) return '📊';
    if (nameLower.includes('devops') || nameLower.includes('sys') || nameLower.includes('cloud')) return '☁️';
    if (nameLower.includes('sec') || nameLower.includes('cyber') || nameLower.includes('guard')) return '🛡️';
    return '⚙️';
  };

  const nameUpper = name ? name.toUpperCase() : 'CYBER_AGENT';
  const nameParts = nameUpper.split(' ');
  const displayFirstName = nameParts[0] || 'AGENT';
  const displayLastName = nameParts.slice(1).join(' ') || 'GRID';

  const defaultAvatar = 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80';
  const displayImage = profileImage || defaultAvatar;

  return (
    <div className="cyber-body scanline-overlay" style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
      
      {/* 1. EMBED PREMIUM OVERLAY & CUSTOM STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;600;700&display=swap');

        :root {
          --cyan: #00f5ff;
          --magenta: #ff00aa;
          --yellow: #ffe600;
          --dark: #050a12;
          --dark2: #0a1220;
          --dark3: #0f1e30;
          --grid: #0d2135;
          --text: #c8e8ff;
          --muted: #4a7fa0;
          --glow-c: 0 0 8px #00f5ff88, 0 0 20px #00f5ff33;
          --glow-m: 0 0 8px #ff00aa88, 0 0 20px #ff00aa33;
        }

        .cyber-body {
          background: var(--dark);
          color: var(--text);
          font-family: 'Rajdhani', sans-serif;
          font-size: 16px;
        }

        /* SCANLINE OVERLAY */
        .scanline-overlay::after {
          content: '';
          position: fixed;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,245,255,0.015) 2px,
            rgba(0,245,255,0.015) 4px
          );
          pointer-events: none;
          z-index: 9999;
        }

        /* GRID BG */
        .grid-bg-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid) 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.35;
          z-index: 0;
          pointer-events: none;
        }

        .nav-logo-cyber {
          font-family: 'Orbitron', sans-serif;
          font-weight: 900;
          color: var(--cyan);
          text-shadow: var(--glow-c);
          letter-spacing: 3px;
        }

        .nav-links-cyber { display: flex; gap: 2.5rem; list-style: none; padding-right: 120px; }
        .nav-links-cyber a {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.8rem;
          color: var(--muted);
          text-decoration: none;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: color 0.2s, text-shadow 0.2s;
        }
        .nav-links-cyber a:hover { color: var(--cyan); text-shadow: var(--glow-c); }

        .hero-glitch-bg-cyber {
          position: absolute;
          right: -40px;
          top: 50%;
          transform: translateY(-50%);
          font-family: 'Orbitron', sans-serif;
          font-size: 20vw;
          font-weight: 900;
          color: transparent;
          -webkit-text-stroke: 1px rgba(0,245,255,0.06);
          letter-spacing: -20px;
          user-select: none;
          pointer-events: none;
          animation: pulse-bg-cyber 4s ease-in-out infinite;
        }
        @keyframes pulse-bg-cyber {
          0%,100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .hero-tag-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
          color: var(--magenta);
          letter-spacing: 4px;
          text-transform: uppercase;
          text-shadow: var(--glow-m);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .hero-tag-cyber::before {
          content: '';
          display: block;
          width: 30px;
          height: 1px;
          background: var(--magenta);
          box-shadow: var(--glow-m);
        }

        .hero-name-cyber {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(3rem, 7vw, 5.5rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: 4px;
          color: #fff;
          text-shadow: 0 0 30px rgba(0,245,255,0.3);
          margin-bottom: 0.5rem;
          animation: glitch-name-cyber 8s infinite;
        }
        @keyframes glitch-name-cyber {
          0%,90%,100% { text-shadow: 0 0 30px rgba(0,245,255,0.3); }
          92% { text-shadow: -3px 0 var(--magenta), 3px 0 var(--cyan); transform: skew(-1deg); }
          94% { text-shadow: 3px 0 var(--magenta), -3px 0 var(--cyan); transform: skew(1deg); }
          96% { text-shadow: 0 0 30px rgba(0,245,255,0.3); transform: skew(0); }
        }

        .hero-title-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: clamp(1rem, 2.5vw, 1.4rem);
          color: var(--cyan);
          text-shadow: var(--glow-c);
          letter-spacing: 6px;
          margin-bottom: 2rem;
        }

        .hero-desc-cyber {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text);
          max-width: 560px;
          margin-bottom: 3rem;
          font-weight: 300;
        }

        .btn-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.8rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 0.8rem 2rem;
          border: 1px solid var(--cyan);
          color: var(--cyan);
          background: transparent;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: all 0.2s;
          position: relative;
          clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
        }
        .btn-cyber:hover {
          background: rgba(0,245,255,0.1);
          box-shadow: var(--glow-c), inset 0 0 20px rgba(0,245,255,0.05);
        }
        .btn-cyber.primary {
          background: var(--cyan);
          color: var(--dark);
          font-weight: 700;
        }
        .btn-cyber.primary:hover {
          background: #80f9ff;
          box-shadow: var(--glow-c);
        }

        .stats-bar-cyber {
          display: flex;
          gap: 3rem;
          padding: 2rem 3rem;
          background: rgba(0,245,255,0.03);
          border-top: 1px solid #00f5ff22;
          border-bottom: 1px solid #00f5ff22;
          position: relative;
          z-index: 1;
          flex-wrap: wrap;
          justify-content: center;
        }
        .stat-cyber { text-align: center; }
        .stat-num-cyber {
          font-family: 'Orbitron', sans-serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--cyan);
          text-shadow: var(--glow-c);
          display: block;
        }
        .stat-label-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.7rem;
          color: var(--muted);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .section-header-cyber {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .section-num-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.7rem;
          color: var(--magenta);
          letter-spacing: 3px;
          text-shadow: var(--glow-m);
        }
        .section-title-cyber {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 4px;
        }
        .section-line-cyber {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, #00f5ff33, transparent);
        }

        .about-text-cyber p {
          line-height: 1.9;
          color: #8ab4cc;
          margin-bottom: 1.2rem;
          font-size: 1.05rem;
        }
        .about-text-cyber strong { color: var(--cyan); font-weight: 600; }

        .about-card-cyber {
          background: var(--dark2);
          border: 1px solid #00f5ff22;
          padding: 2rem;
          position: relative;
          clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
        }
        .about-card-cyber::before {
          content: '';
          position: absolute;
          top: 0; right: 20px;
          width: 20px; height: 20px;
          background: var(--dark);
          border-bottom: 1px solid #00f5ff22;
          border-left: 1px solid #00f5ff22;
          clip-path: polygon(0 0, 100% 100%, 0 100%);
        }

        .about-avatar-cyber {
          width: 100px;
          height: 100px;
          border: 2px solid var(--cyan);
          border-radius: 50%;
          background: linear-gradient(135deg, #0f2a40, #1a3a55);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Orbitron', sans-serif;
          font-size: 2.2rem;
          font-weight: 900;
          color: var(--cyan);
          text-shadow: var(--glow-c);
          box-shadow: var(--glow-c);
          margin: 0 auto 1.5rem;
          position: relative;
        }
        .about-avatar-cyber::after {
          content: '';
          position: absolute;
          inset: -6px;
          border: 1px solid rgba(0,245,255,0.2);
          border-radius: 50%;
          animation: spin-border-cyber 6s linear infinite;
        }
        @keyframes spin-border-cyber {
          to { transform: rotate(360deg); }
        }

        .about-info-cyber { text-align: center; }
        .about-info-cyber h3 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 2px;
          margin-bottom: 0.3rem;
        }
        .about-info-cyber .role-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.8rem;
          color: var(--magenta);
          text-shadow: var(--glow-m);
          letter-spacing: 3px;
          margin-bottom: 1.5rem;
        }
        .about-details-cyber { text-align: left; margin-top: 1.5rem; border-top: 1px solid #00f5ff22; padding-top: 1.5rem; }
        .about-detail-cyber {
          display: flex;
          gap: 1rem;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
        }
        .about-detail-cyber .key-cyber {
          font-family: 'Share Tech Mono', monospace;
          color: var(--muted);
          min-width: 80px;
          font-size: 0.75rem;
          letter-spacing: 1px;
        }
        .about-detail-cyber .val-cyber { color: var(--text); }

        .skills-grid-cyber {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.5rem;
        }
        .skill-card-cyber {
          background: var(--dark2);
          border: 1px solid #00f5ff15;
          padding: 1.5rem;
          transition: border-color 0.3s, transform 0.3s;
          clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%);
          position: relative;
        }
        .skill-card-cyber:hover {
          border-color: #00f5ff55;
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0,245,255,0.07);
        }
        .skill-card-icon-cyber {
          font-size: 1.8rem;
          margin-bottom: 0.75rem;
        }
        .skill-card-cyber h4 {
          font-family: 'Orbitron', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--cyan);
          letter-spacing: 2px;
          margin-bottom: 0.75rem;
        }
        .skills-grid-cyber .skill-tags-cyber { display: flex; flex-wrap: wrap; gap: 0.4rem; }
        .skills-grid-cyber .skill-tag-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.7rem;
          padding: 0.25rem 0.6rem;
          border: 1px solid #00f5ff30;
          color: #7ac7d8;
          letter-spacing: 1px;
          background: rgba(0,245,255,0.05);
        }

        .projects-grid-cyber {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 2rem;
        }
        .project-card-cyber {
          background: var(--dark2);
          border: 1px solid #00f5ff15;
          position: relative;
          overflow: hidden;
          transition: all 0.3s;
          clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px));
        }
        .project-card-cyber:hover {
          border-color: rgba(0,245,255,0.4);
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(0,245,255,0.08), var(--glow-c);
        }
        .project-accent-cyber {
          height: 3px;
          background: linear-gradient(90deg, var(--cyan), var(--magenta));
        }
        .project-body-cyber { padding: 1.5rem; }
        .project-num-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.65rem;
          color: var(--magenta);
          letter-spacing: 3px;
          margin-bottom: 0.5rem;
          text-shadow: var(--glow-m);
        }
        .project-card-cyber h3 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 2px;
          margin-bottom: 0.75rem;
        }
        .project-card-cyber p {
          font-size: 0.95rem;
          line-height: 1.7;
          color: #7a9ab0;
          margin-bottom: 1.2rem;
        }
        .project-stack-cyber { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.2rem; }
        .project-tag-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.65rem;
          padding: 0.2rem 0.6rem;
          border: 1px solid #ff00aa33;
          color: #d080b0;
          background: rgba(255,0,170,0.05);
          letter-spacing: 1px;
        }
        .project-link-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.7rem;
          color: var(--cyan);
          text-decoration: none;
          letter-spacing: 2px;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: text-shadow 0.2s;
        }
        .project-link-cyber:hover { text-shadow: var(--glow-c); }
        .project-link-cyber::after { content: ' →'; }

        .timeline-cyber { position: relative; padding-left: 2rem; }
        .timeline-cyber::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(180deg, var(--cyan), var(--magenta), transparent);
        }
        .timeline-item-cyber {
          position: relative;
          margin-bottom: 3rem;
          padding-left: 2rem;
        }
        .timeline-item-cyber::before {
          content: '';
          position: absolute;
          left: -0.4rem;
          top: 0.4rem;
          width: 8px;
          height: 8px;
          border: 1px solid var(--cyan);
          background: var(--dark);
          box-shadow: var(--glow-c);
          transform: rotate(45deg);
        }
        .timeline-date-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.7rem;
          color: var(--magenta);
          letter-spacing: 3px;
          margin-bottom: 0.4rem;
          text-shadow: var(--glow-m);
        }
        .timeline-item-cyber h3 {
          font-family: 'Orbitron', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 2px;
          margin-bottom: 0.2rem;
        }
        .timeline-company-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
          color: var(--cyan);
          letter-spacing: 2px;
          margin-bottom: 0.75rem;
          text-shadow: var(--glow-c);
        }
        .timeline-item-cyber ul {
          list-style: none;
          padding: 0;
        }
        .timeline-item-cyber ul li {
          font-size: 0.95rem;
          color: #7a9ab0;
          margin-bottom: 0.4rem;
          padding-left: 1.2rem;
          position: relative;
          line-height: 1.6;
        }
        .timeline-item-cyber ul li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--cyan);
          font-size: 0.7rem;
        }

        .contact-glow-cyber {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 300px;
          background: radial-gradient(ellipse, rgba(0,245,255,0.04) 0%, transparent 70%);
          pointer-events: none;
        }
        .contact-grid-cyber {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          margin: 3rem 0;
        }
        .contact-item-cyber {
          background: var(--dark2);
          border: 1px solid #00f5ff22;
          padding: 1.5rem 2.5rem;
          text-decoration: none;
          color: var(--text);
          transition: all 0.2s;
          clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          min-width: 200px;
        }
        .contact-item-cyber:hover {
          border-color: rgba(0,245,255,0.5);
          box-shadow: var(--glow-c);
          transform: translateY(-4px);
        }
        .contact-item-cyber .ci-label-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.65rem;
          color: var(--muted);
          letter-spacing: 3px;
          text-transform: uppercase;
        }
        .contact-item-cyber .ci-val-cyber {
          font-family: 'Rajdhani', sans-serif;
          font-size: 1rem;
          color: var(--cyan);
          font-weight: 600;
        }
        .contact-sub-cyber {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.75rem;
          color: var(--muted);
          letter-spacing: 2px;
          margin-top: 1rem;
        }
        .contact-bigtext-cyber {
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          font-weight: 900;
          color: #fff;
          letter-spacing: 4px;
          margin-bottom: 1rem;
          text-shadow: 0 0 40px rgba(0,245,255,0.2);
        }
        .contact-desc-cyber {
          font-size: 1.05rem;
          color: var(--muted);
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .cursor-dot-cyber {
          position: fixed;
          width: 6px;
          height: 6px;
          background: var(--cyan);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          box-shadow: var(--glow-c);
          transition: transform 0.1s;
        }
        .cursor-ring-cyber {
          position: fixed;
          width: 28px;
          height: 28px;
          border: 1px solid rgba(0,245,255,0.5);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99998;
          transition: transform 0.08s, left 0.12s ease-out, top 0.12s ease-out;
        }

        .hero-photo-wrap-cyber {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          z-index: 2;
          animation: float-photo-cyber 4s ease-in-out infinite;
        }
        @keyframes float-photo-cyber {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .hero-photo-frame-cyber {
          position: relative;
          width: 300px;
          height: 360px;
          border: 1px solid rgba(0,245,255,0.4);
          overflow: hidden;
          clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px));
          cursor: pointer;
        }
        .hero-photo-frame-cyber::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,245,255,0.08) 0%, transparent 40%, rgba(255,0,170,0.06) 100%);
          z-index: 2;
          pointer-events: none;
        }
        .photo-scanlines-cyber {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0,0,0,0.25) 3px,
            rgba(0,0,0,0.25) 4px
          );
          z-index: 3;
          pointer-events: none;
        }
        .photo-glitch-line-cyber {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: rgba(0,245,255,0.6);
          z-index: 4;
          animation: scan-line-cyber 3s linear infinite;
          pointer-events: none;
        }
        @keyframes scan-line-cyber {
          0% { top: -2px; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .hero-photo-img-cyber {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: saturate(0.8) contrast(1.1);
          transition: filter 0.3s;
        }
        .hero-photo-frame-cyber:hover .hero-photo-img-cyber {
          filter: saturate(1.2) contrast(1.1) hue-rotate(10deg);
        }
        .photo-corner-cyber {
          position: absolute;
          width: 16px; height: 16px;
          z-index: 5;
          pointer-events: none;
        }
        .photo-corner-cyber.tl { top: 4px; left: 4px; border-top: 2px solid var(--cyan); border-left: 2px solid var(--cyan); }
        .photo-corner-cyber.tr { top: 28px; right: 4px; border-top: 2px solid var(--cyan); border-right: 2px solid var(--cyan); }
        .photo-corner-cyber.bl { bottom: 28px; left: 4px; border-bottom: 2px solid var(--magenta); border-left: 2px solid var(--magenta); }
        .photo-corner-cyber.br { bottom: 4px; right: 4px; border-bottom: 2px solid var(--magenta); border-right: 2px solid var(--magenta); }
        .photo-overlay-text-cyber {
          position: absolute;
          bottom: 10px;
          left: 12px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.65rem;
          color: rgba(0,245,255,0.7);
          letter-spacing: 2px;
          z-index: 5;
          pointer-events: none;
        }
        .photo-status-bar-cyber {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.65rem;
          color: var(--muted);
          letter-spacing: 2px;
          background: rgba(0,245,255,0.05);
          border: 1px solid rgba(0,245,255,0.15);
          padding: 0.4rem 1rem;
          width: 100%;
          justify-content: center;
        }
        .psb-dot-cyber {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #00ff88;
          box-shadow: 0 0 6px #00ff88;
          animation: blink-dot-cyber 1.5s ease-in-out infinite;
        }
        @keyframes blink-dot-cyber {
          0%,100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        .psb-text-cyber { color: #00ff88; }
        .psb-id-cyber { color: rgba(0,245,255,0.5); margin-left: auto; }

        /* SCROLL ANIMATIONS */
        .fade-in-cyber {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fade-in-cyber.visible { opacity: 1; transform: translateY(0); }

        @media (max-width: 768px) {
          .nav-links-cyber { display: none; }
          .hero-photo-wrap-cyber { order: -1; }
          .hero-photo-frame-cyber { width: 200px; height: 240px; }
          .hero-glitch-bg-cyber { display: none; }
          .stats-bar-cyber { gap: 1.5rem; padding: 1.5rem; }
        }

        @keyframes fadeInGlow {
          from {
            opacity: 0;
            transform: translateY(-20px);
            box-shadow: 0 0 0 rgba(0, 245, 255, 0);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            box-shadow: 0 0 20px rgba(0, 245, 255, 0.05);
          }
        }
      `}</style>

      {/* 2. CRT & GRID BG ELEMENT */}
      <div className="grid-bg-overlay"></div>
      <div className="cursor-dot-cyber" ref={dotRef}></div>
      <div className="cursor-ring-cyber" ref={ringRef}></div>

      {/* 3. FIXED HIGH-TECH NAV */}
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 3rem',
        background: 'rgba(5,10,18,0.85)',
        borderBottom: '1px solid #00f5ff22',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)'
      }}>
        <div className="nav-logo-cyber">{name ? `${name.toUpperCase().split(' ')[0]}.EXE` : 'AGENT.EXE'}</div>
        <ul className="nav-links-cyber">
          <li><a href="#about">[about]</a></li>
          <li><a href="#skills">[skills]</a></li>
          <li><a href="#projects">[projects]</a></li>
          <li><a href="#contact">[contact]</a></li>
        </ul>
      </nav>

      {/* 4. HERO SECTION */}
      <section id="hero" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8rem 3rem 4rem 3rem',
        position: 'relative',
        zIndex: 1,
        gap: '2rem',
        flexWrap: 'wrap'
      }}>
        <div className="hero-glitch-bg-cyber">{name ? name.substring(0, 2).toUpperCase() : 'AI'}</div>
        
        <div style={{ flex: 1, minWidth: '300px', zIndex: 2 }}>
          <div className="hero-tag-cyber">{tagline || 'AI/ML ENGINEER'} · {location || 'MATRIX SEC_9'}</div>
          
          <h1 className="hero-name-cyber">
            {displayFirstName}
            {displayLastName && <><br />{displayLastName}</>}
          </h1>
          
          <div className="hero-title-cyber">// ARTIFICIAL INTELLIGENCE NETWORK</div>
          
          <p className="hero-desc-cyber">
            {bio || 'Building intelligent systems that learn, adapt, and evolve in deep-cyber production layers.'}
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-cyber primary">View Projects</a>
            <a href="#contact" className="btn-cyber">Contact Me</a>
          </div>
        </div>

        {/* HIGH-TECH FLOATING HERO PHOTO */}
        <div className="hero-photo-wrap-cyber">
          <div className="hero-photo-frame-cyber">
            <div className="photo-corner-cyber tl"></div>
            <div className="photo-corner-cyber tr"></div>
            <div className="photo-corner-cyber bl"></div>
            <div className="photo-corner-cyber br"></div>
            <div className="photo-scanlines-cyber"></div>
            <div className="photo-glitch-line-cyber"></div>
            <img src={displayImage} alt={name || 'Agent'} className="hero-photo-img-cyber" />
            <div className="photo-overlay-text-cyber">{(name ? name.replace(/\s+/g, '_') : 'AGENT').toUpperCase()}.JPG</div>
          </div>
          
          <div className="photo-status-bar-cyber">
            <span className="psb-dot-cyber"></span>
            <span className="psb-text-cyber">IDENTITY_VERIFIED</span>
            <span className="psb-id-cyber">ID: {name ? name.substring(0, 4).toUpperCase() : 'AM'}-2026-SYS</span>
          </div>
        </div>
      </section>

      {/* 5. CYBERMETRIC STATS BAR */}
      <div className="stats-bar-cyber">
        <div className="stat-cyber">
          <span className="stat-num-cyber">5+</span>
          <span className="stat-label-cyber">Years Experience</span>
        </div>
        <div className="stat-cyber">
          <span className="stat-num-cyber">38</span>
          <span className="stat-label-cyber">Models Deployed</span>
        </div>
        <div className="stat-cyber">
          <span className="stat-num-cyber">12</span>
          <span className="stat-label-cyber">Research Papers</span>
        </div>
        <div className="stat-cyber">
          <span className="stat-num-cyber">99.2%</span>
          <span className="stat-label-cyber">Model Accuracy (best)</span>
        </div>
      </div>

      {/* 6. ABOUT SECTION */}
      <section id="about" style={{ padding: '6rem 3rem', zIndex: 1, position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <div className="about-text-cyber fade-in-cyber">
            <div className="section-header-cyber">
              <span className="section-num-cyber">01 /</span>
              <h2 className="section-title-cyber">ABOUT</h2>
              <div className="section-line-cyber"></div>
            </div>
            
            <p>I'm <strong>{name || 'Arjun Mehta'}</strong>, an AI/ML Engineer with a deep obsession for building machines that think, learn, and evolve in production layers.</p>
            <p>My work spans <strong>computer vision, NLP, reinforcement learning</strong> and MLOps — from writing the first line of a model to ensuring it handles millions of inference requests per day in production.</p>
            <p>Outside the terminal, I contribute to open-source AI projects, mentor junior ML engineers, and occasionally burn GPUs on weekend experiments just because I can.</p>
            
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn-cyber" style={{ marginTop: '1.5rem' }}>
                <FileText size={14} style={{ marginRight: '8px', display: 'inline-block', verticalAlign: 'middle' }} />
                <span>Decrypt CV / Resume</span>
              </a>
            )}
          </div>

          {/* ABOUT HIGHEST AESTHETIC DECRYPTED CARD */}
          <div className="fade-in-cyber" style={{ animationDelay: '0.2s' }}>
            <div className="about-card-cyber">
              <div className="about-avatar-cyber">
                <img src={displayImage} alt={name || 'Agent'} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
              
              <div className="about-info-cyber">
                <h3>{nameUpper}</h3>
                <div className="role-cyber">{tagline ? tagline.toUpperCase() : 'AI / ML ENGINEER'}</div>
                
                <div className="about-details-cyber">
                  <div className="about-detail-cyber">
                    <span className="key-cyber">LOCATION</span>
                    <span className="val-cyber">{location || 'Global Operations'}</span>
                  </div>
                  <div className="about-detail-cyber">
                    <span className="key-cyber">EDUCATION</span>
                    <span className="val-cyber">IIT Bombay (M.Tech)</span>
                  </div>
                  <div className="about-detail-cyber">
                    <span className="key-cyber">FOCUS</span>
                    <span className="val-cyber">Deep Learning, Full Stack</span>
                  </div>
                  <div className="about-detail-cyber">
                    <span className="key-cyber">STATUS</span>
                    <span className="val-cyber" style={{ color: '#00ff88' }}>● Available for roles</span>
                  </div>
                  <div className="about-detail-cyber">
                    <span className="key-cyber">LANGS</span>
                    <span className="val-cyber">Python, C++, JS, Rust</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SKILLS SECTION */}
      {skills && skills.length > 0 && (
        <section id="skills" style={{ padding: '6rem 3rem', background: 'rgba(0,245,255,0.015)', zIndex: 1, position: 'relative' }}>
          <div className="section-header-cyber fade-in-cyber">
            <span className="section-num-cyber">02 /</span>
            <h2 className="section-title-cyber">SKILLS</h2>
            <div className="section-line-cyber"></div>
          </div>
          
          <div className="skills-grid-cyber">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card-cyber fade-in-cyber">
                <div className="skill-card-icon-cyber">{getCategoryIcon(skill.category)}</div>
                <h4>{skill.category}</h4>
                <div className="skill-tags-cyber">
                  {skill.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="skill-tag-cyber">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. FEATURED PROJECTS SHOWCASE */}
      {projects && projects.length > 0 && (
        <section id="projects" style={{ padding: '6rem 3rem', zIndex: 1, position: 'relative' }}>
          <div className="section-header-cyber fade-in-cyber">
            <span className="section-num-cyber">03 /</span>
            <h2 className="section-title-cyber">PROJECTS</h2>
            <div className="section-line-cyber"></div>
          </div>
          
          <div className="projects-grid-cyber">
            {projects.map((proj, pIdx) => {
              const borderColors = [
                'linear-gradient(90deg, var(--cyan), var(--magenta))',
                'linear-gradient(90deg, var(--magenta), var(--yellow))',
                'linear-gradient(90deg, #7b00ff, var(--cyan))',
                'linear-gradient(90deg, var(--yellow), #00ff88)'
              ];
              const accentColor = borderColors[pIdx % borderColors.length];

              return (
                <div key={proj._id} className="project-card-cyber fade-in-cyber">
                  <div className="project-accent-cyber" style={{ background: accentColor }}></div>
                  <div className="project-body-cyber">
                    <div className="project-num-cyber">PROJECT_00{pIdx + 1}</div>
                    <h3>{(proj.title || 'UPLINK CODE').toUpperCase()}</h3>
                    <p>{proj.description}</p>
                    
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div className="project-stack-cyber">
                        {proj.techStack.map((tech, i) => (
                          <span key={i} className="project-tag-cyber">{tech}</span>
                        ))}
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', gap: '15px' }}>
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="project-link-cyber">
                          View Project
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="project-link-cyber" style={{ color: 'var(--magenta)' }}>
                          GitHub Source
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. DEPLOYMENT TIMELINE */}
      <section id="experience" style={{ padding: '6rem 3rem', background: 'rgba(255,0,170,0.01)', zIndex: 1, position: 'relative' }}>
        <div className="section-header-cyber fade-in-cyber">
          <span className="section-num-cyber">04 /</span>
          <h2 className="section-title-cyber">EXPERIENCE</h2>
          <div className="section-line-cyber"></div>
        </div>
        
        <div className="timeline-cyber">
          {cyberTimelineItems.map((exp, expIdx) => (
            <div className="timeline-item-cyber fade-in-cyber" key={expIdx}>
              <div className="timeline-date-cyber">{exp.year || 'YEAR'}</div>
              <h3>{exp.role || 'ROLE TITLE'}</h3>
              <div className="timeline-company-cyber">{exp.company || '// COMPANY NAME'}</div>
              <ul>
                {(exp.bullets || []).map((bullet, bulletIdx) => (
                  <li key={bulletIdx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 10. ESTABLISH COMMUNICATION UPLINK */}
      <section id="contact" style={{ padding: '6rem 3rem', textAlign: 'center', zIndex: 1, position: 'relative' }}>
        <div className="contact-glow-cyber"></div>
        
        <div className="section-header-cyber fade-in-cyber" style={{ justifyContent: 'center', flexDirection: 'column', gap: '0.5rem' }}>
          <span className="section-num-cyber">05 /</span>
          <div className="section-header-cyber" style={{ marginBottom: 0, width: '100%', justifyContent: 'center' }}>
            <div className="section-line-cyber"></div>
            <h2 className="section-title-cyber">CONTACT</h2>
            <div className="section-line-cyber"></div>
          </div>
        </div>

        <div className="fade-in-cyber">
          <div className="contact-bigtext-cyber">LET'S BUILD SOMETHING</div>
          <p className="contact-desc-cyber">Open to senior AI/ML roles, research collaborations, and high-impact consulting engagements.</p>
        </div>

        {/* 4 CYBER DECK GRID LINK BUTTONS */}
        <div className="contact-grid-cyber fade-in-cyber">
          <div 
            onClick={(e) => { e.preventDefault(); setShowContactForm(!showContactForm); }}
            className="contact-item-cyber"
            style={{ cursor: 'pointer' }}
          >
            <span className="ci-label-cyber">Email</span>
            <span className="ci-val-cyber">{cyberContactInfo.email}</span>
          </div>
          <a href={linkedinUrl || '#'} target={linkedinUrl ? '_blank' : undefined} rel={linkedinUrl ? 'noreferrer' : undefined} className="contact-item-cyber" onClick={(e) => { if (!linkedinUrl) e.preventDefault(); }}>
            <span className="ci-label-cyber">LinkedIn</span>
            <span className="ci-val-cyber">{cyberContactInfo.linkedin}</span>
          </a>
          <a href={githubUrl || '#'} target={githubUrl ? '_blank' : undefined} rel={githubUrl ? 'noreferrer' : undefined} className="contact-item-cyber" onClick={(e) => { if (!githubUrl) e.preventDefault(); }}>
            <span className="ci-label-cyber">GitHub</span>
            <span className="ci-val-cyber">{cyberContactInfo.github}</span>
          </a>
          <a href="#" className="contact-item-cyber" onClick={(e) => e.preventDefault()}>
            <span className="ci-label-cyber">HuggingFace</span>
            <span className="ci-val-cyber">{cyberContactInfo.huggingface}</span>
          </a>
        </div>

        <div className="contact-sub-cyber fade-in-cyber">// {cyberContactInfo.status}</div>

        {/* DYNAMIC SECURE UPLINK DECK (REVEALS ON EMAIL CLICK) */}
        {showContactForm && (
          <div style={{ 
            maxWidth: '600px', 
            margin: '3rem auto 0 auto', 
            textAlign: 'left', 
            background: 'var(--dark)', 
            border: '1px solid #00f5ff22', 
            padding: '2rem', 
            clipPath: 'polygon(16px 0%, 100% 0%, calc(100% - 16px) 100%, 0% 100%)',
            animation: 'fadeInGlow 0.5s ease-out forwards' 
          }}>
            {/* TERMINAL HEADER & CLOSE HANDLE */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #00f5ff22', paddingBottom: '0.75rem' }}>
              <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: 'var(--cyan)', letterSpacing: '2px', textShadow: 'var(--glow-c)' }}>
                &gt;&gt; SECURE_COMM_DECK.EXE
              </span>
              <button 
                type="button"
                onClick={() => setShowContactForm(false)}
                style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  color: 'var(--magenta)', 
                  fontFamily: 'Share Tech Mono, monospace', 
                  fontSize: '0.75rem', 
                  cursor: 'pointer', 
                  letterSpacing: '1px', 
                  textShadow: 'var(--glow-m)',
                  padding: 0
                }}
              >
                [× CLOSE TERMINAL]
              </button>
            </div>

            {status.text && (
              <div style={{
                padding: '14px',
                borderRadius: '4px',
                fontSize: '13px',
                marginBottom: '20px',
                border: `1px solid ${status.type === 'success' ? '#00ff88' : '#ff007f'}`,
                background: status.type === 'success' ? 'rgba(0, 255, 136, 0.05)' : 'rgba(255, 0, 127, 0.05)',
                color: status.type === 'success' ? '#00ff88' : '#ff007f',
                fontFamily: 'Share Tech Mono, monospace',
                letterSpacing: '1px'
              }}>
                {status.text}
              </div>
            )}

            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '2px', marginBottom: '0.5rem' }}>PACKET_ID (YOUR NAME)</label>
                <input 
                  type="text" 
                  required 
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  style={{
                    width: '100%', padding: '12px', background: 'var(--dark2)', border: '1px solid #00f5ff33',
                    color: 'var(--text)', fontFamily: 'inherit', fontSize: '15px', outline: 'none',
                    clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '2px', marginBottom: '0.5rem' }}>COMM_LINK (EMAIL ADDRESS)</label>
                <input 
                  type="email" 
                  required 
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  style={{
                    width: '100%', padding: '12px', background: 'var(--dark2)', border: '1px solid #00f5ff33',
                    color: 'var(--text)', fontFamily: 'inherit', fontSize: '15px', outline: 'none',
                    clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '2px', marginBottom: '0.5rem' }}>PAYLOAD_STREAM (MESSAGE)</label>
                <textarea 
                  required 
                  rows="4" 
                  value={visitorMessage}
                  onChange={(e) => setVisitorMessage(e.target.value)}
                  style={{
                    width: '100%', padding: '12px', background: 'var(--dark2)', border: '1px solid #00f5ff33',
                    color: 'var(--text)', fontFamily: 'inherit', fontSize: '15px', outline: 'none', resize: 'none',
                    clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)'
                  }}
                />
              </div>
              
              <button type="submit" disabled={loading} className="btn-cyber primary" style={{ width: '100%', padding: '1rem', border: 'none' }}>
                {loading ? '>> INITIATING MATRIX UPLINK...' : '>> DISPATCH COMM PACKET'}
              </button>
            </form>
          </div>
        )}
      </section>

      {/* 11. FOOTER SYSTEM LAYER */}
      <footer style={{
        padding: '2rem 3rem',
        borderTop: '1px solid #00f5ff15',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        position: 'relative',
        zIndex: 1
      }}>
        <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '2px', margin: 0 }}>
          © 2025 <span style={{ color: 'var(--cyan)' }}>{nameUpper}</span> – DESIGNED & CODED FROM SCRATCH
        </p>
        <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '2px', margin: 0 }}>
          {location ? location.toUpperCase() : 'MUMBAI, INDIA'} <span style={{ color: 'var(--cyan)' }}>//</span> {tagline ? tagline.toUpperCase() : 'ML ENGINEER'} <span style={{ color: 'var(--cyan)' }}>//</span> BUILT IN THE DARK
        </p>
      </footer>

    </div>
  );
};

export default CyberpunkNeon;
