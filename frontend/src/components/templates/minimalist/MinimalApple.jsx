import React, { useState, useEffect, useRef } from 'react';
import { Globe, MapPin, FileText, Cpu, Wrench, Database, Cloud, Smartphone, Bot } from 'lucide-react';
import Github from '../../icons/Github';

const MinimalApple = ({ userData, projects }) => {
  const { name, bio, profileImage, resumeUrl, tagline, location, skills, contactInfo, corporateStats } = userData;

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

  const linkedinUrl = normalizeProfileUrl(contactInfo?.linkedin, 'linkedin');
  const githubUrl = normalizeProfileUrl(contactInfo?.github, 'github');

  const timelineItems = skills?._experience || [
    {
      year: "2024 – Present",
      role: "Senior Full Stack Engineer",
      company: "Zepto (Quick Commerce) · Bangalore",
      desc: "Leading the consumer checkout squad. Shaved 800ms off checkout latency, resulting in a 4.2% uplift in conversions."
    },
    {
      year: "2022 – 2024",
      role: "Full Stack Developer",
      company: "Razorpay · Remote",
      desc: "Built and maintained core payment gateway integrations. Designed the plugin architecture adopted by 3,000+ merchant implementations."
    },
    {
      year: "2021 – 2022",
      role: "Frontend Engineer",
      company: "Freshworks · Chennai",
      desc: "Developed the new CRM dashboard in React with Figma-to-code fidelity. Mentored 3 junior engineers."
    },
    {
      year: "2019 – 2021",
      role: "Junior Developer",
      company: "TCS · Hyderabad",
      desc: "Enterprise BFSI projects. Built REST APIs for a major insurance firm's claims portal handling 50k+ daily requests."
    }
  ];

  const coreValues = skills?._coreValues || [
    {
      icon: "🇮🇳",
      title: "Built for Bharat",
      desc: "I optimize for low-bandwidth, regional language, and mobile-first use cases by default."
    },
    {
      icon: "📐",
      title: "Systems thinking",
      desc: "Clean architecture and testability are non-negotiables, even at startup speed."
    },
    {
      icon: "🤝",
      title: "Collaboration first",
      desc: "The best code comes from teams that communicate well. I invest in that."
    }
  ];

  const experienceStats = (corporateStats && Array.isArray(corporateStats) && corporateStats.length > 0)
    ? corporateStats
    : [
        { value: '800+', label: 'ACTIVE CLIENTS' },
        { value: '25+', label: 'YEARS PRACTICE' },
        { value: '98%', label: 'COMPLIANCE RATE' },
        { value: '₹500Cr', label: 'MANAGED ANNUALLY' }
      ];

  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorMessage, setVisitorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [showContactForm, setShowContactForm] = useState(false);



  // IntersectionObserver scroll reveal triggers
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = document.querySelectorAll('.reveal-minami');
    elements.forEach((el) => observer.observe(el));
    return () => {
      elements.forEach((el) => observer.unobserve(el));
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
        setStatus({ type: 'success', text: '>> SECURE DISPATCH SENT SUCCESSFUL. NAMASTE.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Transmission blocked by gateway routing.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network Error: Secured relay could not dispatch.' });
    } finally {
      setLoading(false);
    }
  };

  const nameUpper = name ? name.toUpperCase() : 'MINAMI SL';
  const nameParts = nameUpper.split(' ');
  const displayFirstName = nameParts[0] || 'MINAMI';
  const displayLastName = nameParts.slice(1).join(' ') || 'SL.';

  return (
    <div className="minami-body">
      
      {/* 1. TYPOGRAPHY & COLLISION-FREE EMBEDDED STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&family=Fraunces:ital,wght@0,300;0,600;1,300&display=swap');

        .minami-body {
          --bg: #0a0804;
          --surface: #141008;
          --card: #1a1510;
          --border: #2a2018;
          --saffron: #FF9933;
          --gold: #E8B04B;
          --cream: #F5E6C8;
          --muted: #8a7a60;
          --white: #FAF6EE;
          --green: #138808;
          --chakra: #0047AB;

          background: var(--bg);
          color: var(--white);
          font-family: 'DM Mono', monospace;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }



        /* Noise filter layer overlay */
        .minami-body::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9997;
          opacity: 0.4;
        }

        /* Hero Flag Stripe indicator */
        .flag-stripe-minami {
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, var(--saffron) 33.3%, white 33.3%, white 66.6%, var(--green) 66.6%);
        }

        .hero-mandala-minami {
          position: absolute;
          right: -60px;
          top: 50%;
          transform: translateY(-50%);
          width: 620px; height: 620px;
          opacity: 0.07;
          animation: spin-mandala 60s linear infinite;
        }
        @keyframes spin-mandala { to { transform: translateY(-50%) rotate(360deg); } }

        /* General layout blocks */
        .hero-minami {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          padding: 7rem 3rem 0 3rem;
          position: relative;
          overflow: hidden;
        }
        
        .hero-tag-minami {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(255,153,51,0.08);
          border: 1px solid rgba(255,153,51,0.2);
          border-radius: 2px;
          padding: 0.4rem 0.8rem;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--saffron);
          margin-bottom: 2rem;
        }
        .hero-tag-minami::before {
          content: '◉';
          font-size: 0.6rem;
          animation: pulse-dot 2s ease infinite;
        }
        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.3} }

        .hero-name-minami {
          font-family: 'Fraunces', serif;
          font-size: clamp(3.5rem, 6vw, 5.5rem);
          font-weight: 300;
          line-height: 1.05;
          color: var(--cream);
          margin-bottom: 0.5rem;
        }
        .hero-name-minami em {
          font-style: italic;
          color: var(--saffron);
        }
        .hero-name-minami .lastname-minami {
          display: block;
          font-weight: 600;
          color: var(--white);
        }

        .hero-title-minami {
          font-family: 'DM Mono', monospace;
          font-size: 0.85rem;
          color: var(--muted);
          letter-spacing: 0.08em;
          margin-bottom: 2rem;
        }
        .hero-title-minami .highlight-minami { color: var(--gold); }

        .hero-bio-minami {
          font-size: 0.875rem;
          line-height: 1.9;
          color: rgba(245,230,200,0.65);
          max-width: 420px;
          margin-bottom: 2.5rem;
        }

        .btn-primary-minami {
          background: var(--saffron);
          color: var(--bg);
          border: none;
          padding: 0.85rem 2rem;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: transform 0.2s, box-shadow 0.2s;
          text-decoration: none;
          display: inline-block;
          margin-right: 1.5rem;
        }
        .btn-primary-minami:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(255,153,51,0.3);
        }

        .btn-ghost-minami {
          background: transparent;
          color: var(--cream);
          border: 1px solid var(--border);
          padding: 0.85rem 2rem;
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: border-color 0.2s, color 0.2s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-ghost-minami:hover { border-color: var(--saffron); color: var(--saffron); }

        /* Right Side Avatar Frame Styles */
        .avatar-frame-minami {
          position: relative;
          width: 320px; height: 400px;
        }
        .avatar-frame-minami::before {
          content: '';
          position: absolute;
          inset: -8px -8px 8px 8px;
          border: 1px solid var(--saffron);
          opacity: 0.3;
          z-index: -1;
        }
        .avatar-frame-minami::after {
          content: '';
          position: absolute;
          bottom: -20px; right: -20px;
          width: 80px; height: 80px;
          background: var(--saffron);
          opacity: 0.1;
          z-index: -1;
        }
        .avatar-placeholder-minami {
          width: 100%; height: 100%;
          background: var(--card);
          border: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }
        .avatar-initials-minami {
          font-family: 'Fraunces', serif;
          font-size: 5rem;
          font-weight: 300;
          color: var(--saffron);
          opacity: 0.7;
        }
        .avatar-label-minami {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: var(--muted);
          text-transform: uppercase;
        }

        .stats-strip-minami {
          background: #071a33;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border: 1px solid rgba(232, 176, 75, 0.18);
          margin: -1.25rem 2.4rem 0;
          position: relative;
          z-index: 3;
        }
        .stats-item-minami {
          padding: 2rem 1rem;
          text-align: center;
          border-right: 1px solid rgba(42, 95, 171, 0.5);
        }
        .stats-item-minami:last-child {
          border-right: none;
        }
        .stats-value-minami {
          font-family: 'Playfair Display', serif;
          font-size: 2.1rem;
          font-weight: 400;
          color: #e3af4d;
          line-height: 1.1;
          margin-bottom: 0.7rem;
        }
        .stats-label-minami {
          font-family: 'DM Mono', monospace;
          font-size: 0.82rem;
          letter-spacing: 0.14em;
          color: #8eb2e0;
          text-transform: uppercase;
        }

        .scroll-hint-minami {
          position: absolute;
          bottom: 2.5rem;
          left: 3rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .scroll-line-minami {
          width: 32px; height: 1px;
          background: var(--muted);
          position: relative;
          overflow: hidden;
        }
        .scroll-line-minami::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: var(--saffron);
          animation: slide-line-minami 1.8s ease infinite;
        }
        @keyframes slide-line-minami { to { left: 100%; } }

        /* Section Layout Presets */
        .section-label-minami {
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--saffron);
          margin-bottom: 1rem;
        }
        .section-label-minami::before { content: '—'; }

        .section-title-minami {
          font-family: 'Fraunces', serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.15;
          margin-bottom: 1rem;
        }
        .section-title-minami em { font-style: italic; color: var(--saffron); }

        .section-divider-minami {
          width: 48px; height: 2px;
          background: var(--saffron);
          margin-bottom: 3rem;
          opacity: 0.6;
        }

        /* Skills Cards Grid styles */
        .skills-section-minami {
          background: var(--surface);
          padding: 6rem 3rem;
        }
        .skills-grid-minami {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          margin-top: 3rem;
        }
        .skill-card-minami {
          background: var(--card);
          padding: 2rem;
          transition: background 0.3s;
          position: relative;
          overflow: hidden;
        }
        .skill-card-minami:hover { background: #201a12; }
        .skill-card-minami::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--saffron);
          transition: width 0.4s ease;
        }
        .skill-card-minami:hover::after { width: 100%; }

        .skill-icon-minami {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          display: block;
        }
        .skill-name-minami {
          font-family: 'Syne', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 0.5rem;
          letter-spacing: 0.05em;
        }
        .skill-tags-minami {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: 1rem;
        }
        .skill-tag-minami {
          font-size: 0.65rem;
          letter-spacing: 0.08em;
          color: var(--muted);
          border: 1px solid var(--border);
          padding: 0.2rem 0.5rem;
          background: rgba(255,153,51,0.03);
        }

        /* Projects Section Deck Styles */
        .projects-section-minami {
          background: var(--bg);
          padding: 6rem 3rem;
        }
        .projects-grid-minami {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .project-card-minami {
          background: var(--card);
          border: 1px solid var(--border);
          padding: 2rem;
          position: relative;
          transition: transform 0.3s ease, border-color 0.3s;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .project-card-minami:hover {
          transform: translateY(-4px);
          border-color: rgba(255,153,51,0.3);
        }
        .project-num-minami {
          font-family: 'Fraunces', serif;
          font-size: 3rem;
          font-weight: 300;
          color: rgba(255,153,51,0.08);
          position: absolute;
          top: 1rem; right: 1.5rem;
          line-height: 1;
        }
        .project-type-minami {
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--saffron);
        }
        .project-name-minami {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--white);
        }
        .project-desc-minami {
          font-size: 0.8rem;
          line-height: 1.8;
          color: rgba(245,230,200,0.55);
          flex: 1;
        }
        .project-stack-minami {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .stack-pill-minami {
          font-size: 0.65rem;
          letter-spacing: 0.06em;
          color: var(--gold);
          background: rgba(232,176,75,0.08);
          border: 1px solid rgba(232,176,75,0.15);
          padding: 0.25rem 0.6rem;
        }
        .project-link-minami {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: var(--saffron);
          text-decoration: none;
          letter-spacing: 0.08em;
          margin-top: 0.5rem;
          transition: gap 0.2s;
        }
        .project-link-minami:hover { gap: 0.8rem; }

        /* Journey & Emojis Deck styles */
        .about-section-minami {
          background: var(--bg);
          padding: 6rem 3rem;
        }
        .about-grid-minami {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
          margin-top: 3rem;
        }
        .timeline-minami { position: relative; }
        .timeline-minami::before {
          content: '';
          position: absolute;
          left: 0; top: 8px; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, var(--saffron), transparent);
          opacity: 0.3;
        }
        .timeline-item-minami {
          padding-left: 2rem;
          position: relative;
          margin-bottom: 2.5rem;
        }
        .timeline-item-minami::before {
          content: '';
          position: absolute;
          left: -3px; top: 8px;
          width: 7px; height: 7px;
          background: var(--saffron);
          border-radius: 50%;
        }
        .timeline-year-minami {
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          color: var(--saffron);
          text-transform: uppercase;
          margin-bottom: 0.3rem;
        }
        .timeline-role-minami {
          font-family: 'Syne', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--cream);
          margin-bottom: 0.3rem;
        }
        .timeline-co-minami {
          font-size: 0.8rem;
          color: var(--muted);
          margin-bottom: 0.6rem;
        }
        .timeline-desc-minami {
          font-size: 0.78rem;
          line-height: 1.8;
          color: rgba(245,230,200,0.5);
        }

        .values-list-minami { list-style: none; }
        .values-list-minami li {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.2rem 0;
          border-bottom: 1px solid var(--border);
          font-size: 0.82rem;
          color: rgba(245,230,200,0.65);
          line-height: 1.7;
        }
        .values-list-minami li::before {
          content: attr(data-icon);
          font-size: 1rem;
          flex-shrink: 0;
          margin-top: 0.1rem;
        }
        .value-title-minami {
          font-family: 'Syne', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--cream);
          display: block;
          margin-bottom: 0.2rem;
        }

        /* Contact Section with large faded नमस्ते glyph */
        .contact-section-minami {
          background: var(--surface);
          padding: 6rem 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .contact-section-minami::before {
          content: 'नमस्ते';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Fraunces', serif;
          font-size: 16rem;
          font-weight: 300;
          color: rgba(255,153,51,0.03);
          pointer-events: none;
          white-space: nowrap;
          letter-spacing: 0.1em;
          z-index: 0;
        }
        .contact-inner-minami { position: relative; z-index: 1; }
        .contact-email-minami {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 300;
          font-style: italic;
          color: var(--cream);
          text-decoration: none;
          display: inline-block;
          margin: 2rem 0;
          transition: color 0.2s;
          letter-spacing: 0.02em;
        }
        .contact-email-minami:hover { color: var(--saffron); }

        .social-row-minami {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 3rem;
          flex-wrap: wrap;
        }
        .social-link-minami {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1.5rem;
          border: 1px solid var(--border);
          color: var(--muted);
          text-decoration: none;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.2s;
        }
        .social-link-minami:hover {
          border-color: var(--saffron);
          color: var(--saffron);
          background: rgba(255,153,51,0.04);
        }

        /* Footer System Styles */
        .footer-minami {
          padding: 2rem 3rem;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--bg);
        }
        .footer-copy-minami {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--muted);
        }
        .footer-made-minami {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--muted);
        }
        .footer-made-minami span { color: var(--saffron); }

        /* Animation reveals */
        .reveal-minami {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-minami.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Dynamic Modal for Contact Form */
        .contact-modal-minami {
          position: fixed;
          inset: 0;
          background: rgba(10, 8, 4, 0.96);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 2rem;
          backdrop-filter: blur(12px);
          animation: fade-in-modal-minami 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .contact-modal-content-minami {
          background: var(--card);
          border: 1px solid var(--border);
          padding: 3rem;
          width: 100%;
          max-width: 580px;
          position: relative;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
          animation: slide-up-modal-minami 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          text-align: left;
        }

        .contact-modal-close-minami {
          position: absolute;
          top: 1.5rem; right: 1.5rem;
          background: transparent;
          color: var(--muted);
          border: 1px solid var(--border);
          padding: 0.4rem 0.8rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
        }
        .contact-modal-close-minami:hover {
          color: var(--saffron);
          border-color: var(--saffron);
          background: rgba(255, 153, 51, 0.04);
        }

        @keyframes fade-in-modal-minami {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-up-modal-minami {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* Responsive Grid media limits */
        @media (max-width: 900px) {
          .hero-minami { grid-template-columns: 1fr; padding: 7rem 1.5rem 4rem; }
          .avatar-frame-minami { display: none; }
          .stats-strip-minami {
            grid-template-columns: repeat(2, 1fr);
            margin: 0 1.5rem;
          }
          .stats-item-minami {
            padding: 1.3rem 0.7rem;
            border-right: 1px solid rgba(42, 95, 171, 0.5);
            border-bottom: 1px solid rgba(42, 95, 171, 0.5);
          }
          .stats-item-minami:nth-child(even) { border-right: none; }
          .stats-item-minami:nth-child(n+3) { border-bottom: none; }
          .stats-value-minami { font-size: 1.55rem; }
          .stats-label-minami { font-size: 0.66rem; letter-spacing: 0.1em; }
          .projects-grid-minami { grid-template-columns: 1fr; }
          .about-grid-minami { grid-template-columns: 1fr; gap: 3rem; }
          .footer-minami { flex-direction: column; gap: 0.5rem; text-align: center; }
        }
        @media (max-width: 600px) {
          .projects-grid-minami { grid-template-columns: 1fr; }
          .skills-grid-minami { grid-template-columns: 1fr; }
        }
      `}</style>



      {/* 3. HERO OVERVIEW PANEL */}
      <section className="hero-minami">
        <div className="flag-stripe-minami"></div>

        {/* Ashoka-inspired spinning mandala geometry overlay */}
        <svg className="hero-mandala-minami" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="180" stroke="#FF9933" strokeWidth="0.5"/>
          <circle cx="200" cy="200" r="140" stroke="#FF9933" strokeWidth="0.5"/>
          <circle cx="200" cy="200" r="100" stroke="#FF9933" strokeWidth="0.5"/>
          <circle cx="200" cy="200" r="60" stroke="#FF9933" strokeWidth="0.5"/>
          <circle cx="200" cy="200" r="20" stroke="#FF9933" strokeWidth="0.8" fill="none"/>
          <g stroke="#FF9933" strokeWidth="0.5">
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(0 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(45 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(90 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(135 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(180 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(225 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(270 200 200)"/>
            <ellipse cx="200" cy="120" rx="12" ry="40" transform="rotate(315 200 200)"/>
          </g>
          <g stroke="#FF9933" strokeWidth="0.3">
            <line x1="200" y1="20" x2="200" y2="380"/>
            <line x1="20" y1="200" x2="380" y2="200"/>
            <line x1="72" y1="72" x2="328" y2="328"/>
            <line x1="328" y1="72" x2="72" y2="328"/>
          </g>
          <g fill="#FF9933">
            <circle cx="200" cy="40" r="2.5"/>
            <circle cx="200" cy="360" r="2.5"/>
            <circle cx="40" cy="200" r="2.5"/>
            <circle cx="360" cy="200" r="2.5"/>
            <circle cx="86" cy="86" r="2.5"/>
            <circle cx="314" cy="314" r="2.5"/>
            <circle cx="314" cy="86" r="2.5"/>
            <circle cx="86" cy="314" r="2.5"/>
          </g>
        </svg>

        <div className="hero-left">
          <div className="hero-tag-minami">Full Stack Developer · {location || 'India 🇮🇳'}</div>
          <h1 className="hero-name-minami">
            <em>{displayFirstName}</em>
            <span className="lastname-minami">{displayLastName}</span>
          </h1>
          <p className="hero-minami-title hero-title-minami">
            Building the web, <span className="highlight-minami">{tagline || 'end to end'}</span> — from {location || 'Bangalore'} with ♥
          </p>
          <p className="hero-bio-minami">
            {bio || 'I craft scalable digital products that solve real problems. With roots in India\'s thriving tech ecosystem and 5+ years of experience across frontend elegance and backend architecture, I bring ideas from whiteboard to production.'}
          </p>
          <div>
            <a href="#projects" className="btn-primary-minami">View Work</a>
            <a href="#contact" className="btn-ghost-minami">Get in Touch</a>
          </div>
        </div>

        {/* Floating Right Photo Avatar or Initials block */}
        <div className="hero-right">
          <div className="avatar-frame-minami">
            {profileImage ? (
              <img src={profileImage} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(20%) sepia(15%)' }} />
            ) : (
              <div className="avatar-placeholder-minami">
                <div className="avatar-initials-minami">{displayFirstName[0] || 'M'}{displayLastName[0] || 'S'}</div>
                <div className="avatar-label-minami">{name || 'Minami SL'}</div>
              </div>
            )}
          </div>
        </div>

        <div className="scroll-hint-minami">
          <div className="scroll-line-minami"></div>
          Scroll to explore
        </div>
      </section>

      <div className="stats-strip-minami reveal-minami">
        {experienceStats.map((stat, idx) => (
          <div className="stats-item-minami" key={idx}>
            <div className="stats-value-minami">{stat.value}</div>
            <div className="stats-label-minami">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* 4. DYNAMIC SKILLS GRID */}
      {skills && skills.length > 0 && (
        <section className="skills-section-minami" id="skills">
          <div className="section-label-minami">Expertise</div>
          <h2 className="section-title-minami">What I <em>build</em> with</h2>
          <div className="section-divider-minami"></div>

          <div className="skills-grid-minami reveal-minami">
            {skills.map((skill, idx) => {
              // Custom metadata for pixel-perfect matches with your screenshot
              const categoryMeta = {
                'Frontend': {
                  icon: <Cpu size={22} style={{ color: '#A78BFA' }} />,
                  desc: 'Pixel-perfect interfaces with modern frameworks and accessibility baked in.'
                },
                'Backend': {
                  icon: <Wrench size={22} style={{ color: '#FBBF24' }} />,
                  desc: 'Robust APIs and microservices designed for scale and maintainability.'
                },
                'Databases': {
                  icon: <Database size={22} style={{ color: '#818CF8' }} />,
                  desc: 'SQL to NoSQL — choosing the right tool for each data problem.'
                },
                'Cloud & DevOps': {
                  icon: <Cloud size={22} style={{ color: '#38BDF8' }} />,
                  desc: 'CI/CD pipelines and cloud infrastructure that keeps teams shipping fast.'
                },
                'Mobile': {
                  icon: <Smartphone size={22} style={{ color: '#F472B6' }} />,
                  desc: 'Cross-platform apps that feel native on both iOS and Android.'
                },
                'AI Integration': {
                  icon: <Bot size={22} style={{ color: '#34D399' }} />,
                  desc: 'Embedding LLMs and intelligent features into production applications.'
                }
              };

              const meta = categoryMeta[skill.category] || {
                icon: <Cpu size={22} style={{ color: 'var(--saffron)' }} />,
                desc: 'Providing enterprise grade architectural integrations and high performant scaling modules.'
              };

              return (
                <div className="skill-card-minami" key={idx}>
                  <div className="skill-icon-bubble-minami" style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    marginBottom: '1.25rem', 
                    height: '42px', 
                    width: '42px', 
                    background: 'rgba(255,255,255,0.03)', 
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    {meta.icon}
                  </div>
                  <div className="skill-name-minami" style={{ 
                    fontWeight: '600', 
                    fontSize: '1rem', 
                    marginBottom: '0.6rem', 
                    color: 'var(--white)',
                    letterSpacing: '0.02em'
                  }}>{skill.category}</div>
                  <p style={{ 
                    fontSize: '0.78rem', 
                    color: 'var(--muted)', 
                    lineHeight: '1.7', 
                    marginBottom: '1.25rem', 
                    minHeight: '40px' 
                  }}>
                    {meta.desc}
                  </p>
                  <div className="skills-tags-minami">
                    {skill.tags.map((tag, tIdx) => (
                      <span className="skill-tag-minami" key={tIdx}>{tag}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. DYNAMIC SELECTED SHOWCASES */}
      {projects && projects.length > 0 && (
        <section className="projects-section-minami" id="projects">
          <div className="section-label-minami">Portfolio</div>
          <h2 className="section-title-minami">Selected <em>work</em></h2>
          <div className="section-divider-minami"></div>

          <div className="projects-grid-minami reveal-minami">
            {projects.map((proj, idx) => (
              <div className="project-card-minami" key={proj._id}>
                <div className="project-num-minami">{String(idx + 1).padStart(2, '0')}</div>
                <div className="project-type-minami">Platform & Application</div>
                <div className="project-name-minami">{proj.title}</div>
                <p className="project-desc-minami">{proj.description}</p>
                <div className="project-stack-minami">
                  {proj.techStack && proj.techStack.map((tech, i) => (
                    <span className="stack-pill-minami" key={i}>{tech}</span>
                  ))}
                </div>
                {proj.liveUrl && (
                  <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="project-link-minami">
                    View Project →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. DYNAMIC CAREER TIMELINE & CORE VALUES */}
      <section className="about-section-minami" id="about">
        <div className="section-label-minami">Journey</div>
        <h2 className="section-title-minami">A little about <em>me</em></h2>
        <div className="section-divider-minami"></div>

        <div className="about-grid-minami reveal-minami">
          <div className="timeline-minami">
            {timelineItems.map((item, idx) => (
              <div className="timeline-item-minami" key={idx}>
                <div className="timeline-year-minami">{item.year}</div>
                <div className="timeline-role-minami">{item.role}</div>
                <div className="timeline-co-minami">{item.company}</div>
                <div className="timeline-desc-minami">{item.desc}</div>
              </div>
            ))}
          </div>

          <div className="about-right">
            <p style={{ fontSize: '0.85rem', lineHeight: '2', color: 'rgba(245,230,200,0.65)', marginBottom: '2.5rem' }}>
              {bio || 'I grew up fascinated by how technology could bridge complex visual structures and operational systems. That belief still drives the products I choose to build — tools that work for everyone, not just those with fast internet and expensive devices.'}
            </p>

            <ul className="values-list-minami">
              {coreValues.map((val, idx) => (
                <li key={idx} data-icon={val.icon || '🇮🇳'}>
                  <div>
                    <span className="value-title-minami">{val.title}</span>
                    {val.desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. CONTACT DECK WITH SECURE ROUTER */}
      <section className="contact-section-minami" id="contact">
        <div className="contact-inner-minami">
          <div className="section-label-minami" style={{ justifyContent: 'center' }}>Let's work together</div>
          <h2 className="section-title-minami" style={{ textAlign: 'center' }}>Have a project in <em>mind?</em></h2>
          <br />
          <a 
            href={`mailto:${userData.email || 'minami@example.com'}`} 
            onClick={(e) => { e.preventDefault(); setShowContactForm(true); }}
            className="contact-email-minami"
          >
            {userData.email || 'minami@example.com'}
          </a>
          <br />
          <p style={{ fontSize: '0.8rem', color: 'var(--muted)', letterSpacing: '0.08em', marginBottom: '2.5rem' }}>
            Based in {location || 'Bangalore'} · Available for freelance & full-time
          </p>

          <div className="social-row-minami">
            <a href={githubUrl || '#'} target={githubUrl ? '_blank' : undefined} rel={githubUrl ? 'noreferrer' : undefined} className="social-link-minami" onClick={(e) => { if (!githubUrl) e.preventDefault(); }}>⬡ GitHub</a>
            <a href={linkedinUrl || '#'} target={linkedinUrl ? '_blank' : undefined} rel={linkedinUrl ? 'noreferrer' : undefined} className="social-link-minami" onClick={(e) => { if (!linkedinUrl) e.preventDefault(); }}>in LinkedIn</a>
            <a href="#" className="social-link-minami" onClick={(e) => e.preventDefault()}>𝕏 Twitter</a>
            <a href={resumeUrl || '#'} target="_blank" rel="noreferrer" className="social-link-minami">↗ Resume</a>
          </div>
        </div>
      </section>

      {/* Dynamic Modal for Contact Form */}
      {showContactForm && (
        <div className="contact-modal-minami">
          <div className="contact-modal-content-minami">
            <button 
              onClick={() => setShowContactForm(false)} 
              className="contact-modal-close-minami"
            >
              [× Close Form]
            </button>
            <div className="section-label-minami">Let's work together</div>
            <h2 className="section-title-minami" style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>
              Start a <em>project</em>
            </h2>
            
            {status.text && (
              <div style={{
                padding: '14px',
                borderRadius: '2px',
                fontSize: '13px',
                marginBottom: '20px',
                border: `1px solid ${status.type === 'success' ? 'var(--saffron)' : '#ff007f'}`,
                background: status.type === 'success' ? 'rgba(255, 153, 51, 0.05)' : 'rgba(255, 0, 127, 0.05)',
                color: status.type === 'success' ? 'var(--saffron)' : '#ff007f',
                fontFamily: 'DM Mono, monospace',
                letterSpacing: '1px'
              }}>
                {status.text}
              </div>
            )}

            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <input 
                type="text" 
                placeholder="YOUR NAME" 
                required 
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                style={{
                  width: '100%', padding: '14px', background: 'var(--bg)', border: '1px solid var(--border)',
                  color: 'var(--white)', fontFamily: 'inherit', fontSize: '14px', outline: 'none'
                }}
              />
              <input 
                type="email" 
                placeholder="YOUR EMAIL ADDRESS" 
                required 
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
                style={{
                  width: '100%', padding: '14px', background: 'var(--bg)', border: '1px solid var(--border)',
                  color: 'var(--white)', fontFamily: 'inherit', fontSize: '14px', outline: 'none'
                }}
              />
              <textarea 
                placeholder="YOUR MESSAGE STREAM..." 
                required 
                rows="4" 
                value={visitorMessage}
                onChange={(e) => setVisitorMessage(e.target.value)}
                style={{
                  width: '100%', padding: '14px', background: 'var(--bg)', border: '1px solid var(--border)',
                  color: 'var(--white)', fontFamily: 'inherit', fontSize: '14px', outline: 'none', resize: 'none'
                }}
              />
              <button 
                type="submit" 
                disabled={loading} 
                className="btn-primary-minami"
                style={{ width: '100%', margin: 0, padding: '1rem', cursor: 'pointer' }}
              >
                {loading ? 'INITIATING TRANSIT...' : 'DISPATCH SECURE TRANSMISSION'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 8. FOOTER */}
      <footer className="footer-minami">
        <div className="footer-copy-minami">© {new Date().getFullYear()} {userData.name || 'Minami SL'}. All rights reserved.</div>
        <div className="footer-made-minami">Designed & built with <span>♥</span> in {location || 'Bangalore, India'}</div>
      </footer>

    </div>
  );
};

export default MinimalApple;
