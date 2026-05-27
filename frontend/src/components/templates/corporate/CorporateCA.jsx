import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Calculator, 
  Receipt, 
  Briefcase, 
  TrendingUp, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Factory, 
  Home, 
  Activity, 
  Truck,
  Send,
  Loader,
  AlertCircle,
  X
} from 'lucide-react';

const CorporateCA = ({ userData, projects }) => {
  const { name, bio, profileImage, tagline, location, skills, email, username, corporateStats } = userData;

  const [selectedEngagement, setSelectedEngagement] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleEngagementClick = (eng) => {
    setSelectedEngagement(eng);
    setActiveImageIndex(0);
  };

  const corporateEngagements = (projects && projects.length > 0)
    ? projects.map((proj, idx) => ({
        num: String(idx + 1).padStart(2, '0'),
        title: proj.title,
        description: proj.description,
        type: proj.techStack && proj.techStack[0] ? proj.techStack[0].toUpperCase() : 'ENGAGEMENT',
        year: proj.createdAt ? new Date(proj.createdAt).getFullYear() : '2026',
        githubUrl: proj.githubUrl,
        liveUrl: proj.liveUrl,
        images: proj.images && proj.images.length > 0 ? proj.images : (proj.image ? [proj.image] : []),
        techStack: proj.techStack || []
      }))
    : (skills?._corporateEngagements || [
        {
          num: "01",
          title: "Audit & Compliance for Rajkot Textile Group",
          description: "Conducted statutory audit and transfer pricing documentation for a large textile manufacturer, optimizing international compliance and cross-border transactions.",
          type: "AUDIT",
          year: "2025",
          images: [
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60'
          ],
          techStack: ['Statutory Audit', 'Transfer Pricing', 'Tax Compliance']
        },
        {
          num: "02",
          title: "GST Litigation & Advisory for Ahmedabad NBFC",
          description: "Successfully represented a prominent financial institution in high-stake GST disputes, securing Input Tax Credit (ITC) reconciliation and resolving compliance mismatches.",
          type: "GST",
          year: "2024",
          images: [
            'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60'
          ],
          techStack: ['GST Litigation', 'ITC Reconciliation', 'Tax Dispute']
        },
        {
          num: "03",
          title: "RERA Audit & Reconciliations for Real Estate Developer",
          description: "Managed complete RERA compliance framework and detailed project cost audits for a multi-phase luxury residential township project in Ahmedabad.",
          type: "ADVISORY",
          year: "2023",
          images: [
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60'
          ],
          techStack: ['RERA Compliance', 'Cost Audit', 'Project Advisory']
        },
        {
          num: "04",
          title: "HUF Succession & Asset Restructuring for Family Business",
          description: "Structured Hindu Undivided Family (HUF) holdings and corporate assets to facilitate seamless generational transfer and minimize future estate taxation liabilities.",
          type: "TAX",
          year: "2022",
          images: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60'
          ],
          techStack: ['HUF Restructuring', 'Succession Planning', 'Asset Management']
        },
        {
          num: "05",
          title: "FEMA Cross-Border Advisory for Pharma Exporter",
          description: "Provided comprehensive FEMA legal advisory and successfully managed RBI compounding applications to regularize foreign exchange transactions.",
          type: "CORPORATE",
          year: "2021",
          images: [
            'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=600&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=60'
          ],
          techStack: ['FEMA Compliance', 'RBI Compounding', 'International Trade']
        }
      ]);

  const corporateVerticals = (userData.corporateVerticals && Array.isArray(userData.corporateVerticals) && userData.corporateVerticals.length > 0)
    ? userData.corporateVerticals
    : [
        { name: "Manufacturing", subtext: "MSME · Large Corp" },
        { name: "Real Estate", subtext: "Builders · Developers" },
        { name: "Healthcare", subtext: "Hospitals · Clinics" },
        { name: "Trading & Export", subtext: "Importers · Exporters" }
      ];

  const corporateContactCards = (userData.contactInfo && userData.contactInfo.phone)
    ? {
        phone: userData.contactInfo.phone,
        email: userData.contactInfo.email || email || "info@sharmaassociates.in",
        linkedin: userData.contactInfo.linkedin || '',
        office: userData.contactInfo.office || location,
        hours: userData.contactInfo.hours || "Mon-Sat: 9.30 AM - 7.00 PM"
      }
    : {
        phone: "+91 99099 12345 · +91 79 2658 7890",
        email: email || "patelpreyansh1409@gmail.com",
        linkedin: '',
        office: "304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009",
        hours: "Mon-Sat: 9.30 AM - 7.00 PM"
      };

  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorMessage, setVisitorMessage] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Map skill categories dynamically to premium Lucide icons
  const getSkillIcon = (categoryName) => {
    const nameLower = categoryName.toLowerCase();
    if (nameLower.includes('direct') || nameLower.includes('tax') || nameLower.includes('backend')) return <Calculator size={18} />;
    if (nameLower.includes('indirect') || nameLower.includes('gst') || nameLower.includes('front')) return <Receipt size={18} />;
    if (nameLower.includes('audit') || nameLower.includes('data')) return <Briefcase size={18} />;
    if (nameLower.includes('advisory') || nameLower.includes('devops') || nameLower.includes('ai')) return <TrendingUp size={18} />;
    return <ShieldCheck size={18} />;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!visitorName || !visitorEmail || !visitorMessage) {
      setStatus({ type: 'error', text: 'Please fill in all the fields.' });
      return;
    }

    setFormLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('http://localhost:5000/api/auth/portfolio/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          name: visitorName,
          email: visitorEmail,
          message: visitorMessage,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', text: 'Message successfully sent. Our office will contact you shortly.' });
        setVisitorName('');
        setVisitorEmail('');
        setVisitorMessage('');
      } else {
        setStatus({ type: 'error', text: data.message || 'Transmission failed. Please try again.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: 'Network connection issue. Please email us directly.' });
    } finally {
      setFormLoading(false);
    }
  };

  // Derive logo acronym from firm name
  const logoAcronym = name 
    ? name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 3).join('&').toUpperCase() 
    : 'S&A';

  return (
    <div className="wrap">
      {/* Scope component styling to avoid any global leakage */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Nunito+Sans:wght@300;400;600;700&display=swap');
        
        .wrap {
          font-family: 'Nunito Sans', sans-serif;
          background: #FFFFFF;
          color: #1A1A2E;
          min-height: 100vh;
        }

        :root {
          --navy: #0A1628;
          --navy2: #132444;
          --gold: #B8922A;
          --gold2: #C9A84C;
          --gold3: #E8D5A0;
          --gold-bg: #FBF6EC;
          --border: #E8E0D0;
          --border2: #D4C8A8;
          --text: #1A1A2E;
          --muted: #6B7280;
          --offwhite: #F8F7F4;
        }

        .navbar-ca {
          background: #0A1628;
          padding: 0.8rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #C9A84C;
        }
        .nav-brand-ca {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nav-logo-ca {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #C9A84C;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Playfair Display', serif;
          font-size: 1.05rem;
          color: #0A1628;
          font-weight: 700;
        }
        .nav-name-ca {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          color: #FFFFFF;
          letter-spacing: 0.04em;
          font-weight: 600;
        }
        .nav-name-ca span {
          color: #E8D5A0;
          font-style: italic;
        }
        .nav-links-ca {
          display: flex;
          gap: 2rem;
          padding-right: 120px;
        }
        .nav-links-ca a {
          font-size: 11px;
          color: #E8D5A0;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }
        .nav-links-ca a:hover {
          color: #FFFFFF;
        }

        .hero-ca {
          background: #F8F7F4;
          border-bottom: 1px solid #E8E0D0;
          display: grid;
          grid-template-columns: 1fr 360px;
          min-height: 380px;
        }
        .hero-left-ca {
          padding: 4rem 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .hero-eyebrow-ca {
          font-size: 11px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #B8922A;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
        }
        .hero-eyebrow-ca::before {
          content: '';
          width: 32px;
          height: 1.5px;
          background: #B8922A;
        }
        .hero-ca h1 {
          font-family: 'Playfair Display', serif;
          font-size: 2.8rem;
          font-weight: 400;
          line-height: 1.2;
          color: #0A1628;
          margin-bottom: 1.2rem;
        }
        .hero-ca h1 em {
          font-style: italic;
          color: #B8922A;
        }
        .hero-sub-ca {
          font-size: 14px;
          color: #6B7280;
          line-height: 1.8;
          font-weight: 300;
          max-width: 520px;
          margin-bottom: 2rem;
        }
        .icai-badge-ca {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #D4C8A8;
          background: #FFFFFF;
          padding: 0.6rem 1.2rem;
          font-size: 11px;
          color: #132444;
          font-weight: 600;
          letter-spacing: 0.04em;
          width: fit-content;
        }
        .icai-badge-ca svg {
          color: #B8922A;
        }
        .hero-img-ca {
          background: #132444;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 0;
          border-left: 1px solid #E8E0D0;
        }
        .hero-img-ca img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .img-label-ca {
          font-size: 10px;
          color: #8EA3C3;
          padding: 0.75rem;
          background: #0A1628;
          width: 100%;
          text-align: center;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-top: 1px solid #C9A84C;
        }

        .stats-bar-ca {
          background: #0A1628;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-bottom: 2px solid #C9A84C;
        }
        .stat-ca {
          padding: 1.8rem 1rem;
          text-align: center;
          border-right: 1px solid #1F3660;
        }
        .stat-ca:last-child {
          border-right: none;
        }
        .stat-val-ca {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 400;
          color: #C9A84C;
        }
        .stat-lbl-ca {
          font-size: 10.5px;
          color: #8EA3C3;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-top: 0.4rem;
          font-weight: 600;
        }

        .section-ca {
          padding: 4rem 3rem;
        }
        .section-ca.alt {
          background: #F8F7F4;
        }
        .sec-head-ca {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        .sec-title-ca {
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          font-weight: 400;
          color: #0A1628;
          letter-spacing: 0.02em;
        }
        .sec-line-ca {
          flex: 1;
          height: 1px;
          background: #E8E0D0;
        }
        .sec-num-ca {
          font-size: 11px;
          color: #B8922A;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 700;
        }

        .services-grid-ca {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .svc-card-ca {
          background: #FFFFFF;
          border: 1px solid #E8E0D0;
          padding: 1.8rem;
          transition: all 0.25s ease;
          cursor: pointer;
        }
        .svc-card-ca:hover {
          border-color: #C9A84C;
          background: #FBF6EC;
          transform: translateY(-2px);
        }
        .svc-icon-wrap-ca {
          width: 42px;
          height: 42px;
          background: #FBF6EC;
          border: 1px solid #D4C8A8;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.2rem;
          color: #B8922A;
        }
        .svc-title-ca {
          font-size: 14px;
          font-weight: 700;
          color: #0A1628;
          margin-bottom: 0.6rem;
          letter-spacing: 0.02em;
        }
        .svc-desc-ca {
          font-size: 12px;
          color: #6B7280;
          line-height: 1.8;
          font-weight: 300;
        }

        .team-grid-ca {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .team-card-ca {
          border: 1px solid #E8E0D0;
          background: #FFFFFF;
          overflow: hidden;
          transition: border-color 0.25s ease, transform 0.25s ease;
          cursor: pointer;
        }
        .team-card-ca:hover {
          border-color: #C9A84C;
          transform: translateY(-2px);
        }
        .team-photo-ca {
          height: 160px;
          background: #132444;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .team-photo-ca img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .team-photo-stripe-ca {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: #C9A84C;
        }
        .team-body-ca {
          padding: 1.2rem 1.4rem;
        }
        .team-name-ca {
          font-size: 14px;
          font-weight: 700;
          color: #0A1628;
          margin-bottom: 4px;
        }
        .team-role-ca {
          font-size: 10.5px;
          color: #B8922A;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 8px;
          font-weight: 700;
        }
        .team-qual-ca {
          font-size: 12px;
          color: #6B7280;
          margin-bottom: 8px;
          font-weight: 600;
        }
        .team-bio-ca {
          font-size: 11.5px;
          color: #6B7280;
          line-height: 1.7;
          font-weight: 300;
        }

        .engagements-ca {
          padding: 0 3rem 4rem;
          background: #F8F7F4;
        }
        .eng-list-ca {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          border: none;
          background: transparent;
        }
        .eng-card-ca {
          background: #FFFFFF;
          border: 1px solid #E8E0D0;
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .eng-card-ca:hover {
          border-color: #C9A84C;
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(10, 22, 40, 0.08);
        }
        .eng-card-img-ca {
          width: 100%;
          height: 180px;
          background: #0A1628;
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid #E8E0D0;
        }
        .eng-card-img-ca img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .eng-card-ca:hover .eng-card-img-ca img {
          transform: scale(1.05);
        }
        .eng-card-badge-ca {
          position: absolute;
          top: 12px;
          left: 12px;
          font-size: 9px;
          color: #B8922A;
          border: 1px solid #D4C8A8;
          padding: 3px 8px;
          font-weight: 700;
          letter-spacing: 0.06em;
          background: rgba(251, 246, 236, 0.95);
          text-transform: uppercase;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }
        .eng-card-body-ca {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .eng-card-header-ca {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 10px;
        }
        .eng-card-title-ca {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          color: #0A1628;
          font-weight: 700;
          line-height: 1.35;
        }
        .eng-card-yr-ca {
          font-size: 10.5px;
          color: #6B7280;
          font-weight: 700;
          background: #F8F7F4;
          padding: 2px 6px;
          border: 1px solid #E8E0D0;
          flex-shrink: 0;
        }
        .eng-card-desc-ca {
          font-size: 12.5px;
          color: #6B7280;
          line-height: 1.6;
          font-weight: 300;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .clients-band-ca {
          background: #0A1628;
          padding: 3rem 3rem;
          border-top: 1px solid #C9A84C;
          border-bottom: 1px solid #C9A84C;
        }
        .clients-inner-ca {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: rgba(255, 255, 255, 0.08);
        }
        .client-cell-ca {
          background: #0A1628;
          padding: 2.5rem 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .client-name-ca {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 400;
          color: #C9A84C;
          margin-bottom: 8px;
          letter-spacing: -0.02em;
        }
        .client-sub-ca {
          font-family: 'Nunito Sans', sans-serif;
          font-size: 10px;
          font-weight: 700;
          color: #94a3b8;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin: 0;
        }

        .contact-section-ca {
          background: #F8F7F4;
          padding: 4rem 3rem;
          border-top: 1px solid #E8E0D0;
        }
        .contact-grid-ca {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 3rem;
          align-items: start;
        }
        .contact-left-ca h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 400;
          color: #0A1628;
          margin-bottom: 1rem;
          line-height: 1.3;
        }
        .contact-left-ca h2 em {
          font-style: italic;
          color: #B8922A;
        }
        .contact-left-ca p {
          font-size: 14px;
          color: #6B7280;
          line-height: 1.8;
          font-weight: 300;
          margin-bottom: 2rem;
        }
        .contact-details-ca {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .contact-row-ca {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 1.1rem 1.3rem;
          background: #FFFFFF;
          border: 1px solid #E8E0D0;
        }
        .contact-row-ca svg {
          color: #B8922A;
          margin-top: 2px;
        }
        .contact-row-text-ca {
          font-size: 12.5px;
          color: #1A1A2E;
          line-height: 1.6;
        }
        .contact-row-text-ca strong {
          color: #0A1628;
          font-weight: 700;
          display: block;
          margin-bottom: 4px;
        }

        /* FORM STYLINGS */
        .form-ca {
          background: #FFFFFF;
          border: 1px solid #E8E0D0;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }
        .form-ca-h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          color: #0A1628;
          border-bottom: 1px solid #E8E0D0;
          padding-bottom: 0.8rem;
          margin-bottom: 0.4rem;
        }
        .form-row-ca {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-row-ca label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #6B7280;
        }
        .form-row-ca input, .form-row-ca textarea {
          border: 1px solid #E8E0D0;
          padding: 10px 14px;
          font-size: 13px;
          font-family: inherit;
          transition: border-color 0.2s;
          background: #FBFBFB;
        }
        .form-row-ca input:focus, .form-row-ca textarea:focus {
          border-color: #B8922A;
          outline: none;
          background: #FFFFFF;
        }
        .submit-btn-ca {
          background: #0A1628;
          color: #C9A84C;
          border: 1px solid #0A1628;
          padding: 0.95rem 1.8rem;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .submit-btn-ca:hover {
          background: #C9A84C;
          color: #0A1628;
          border-color: #C9A84C;
        }
        .form-status-ca {
          padding: 0.8rem 1.2rem;
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .form-status-ca.success {
          background: #ECFDF5;
          border: 1px solid #A7F3D0;
          color: #047857;
        }
        .form-status-ca.error {
          background: #FEF2F2;
          border: 1px solid #FCA5A5;
          color: #B91C1C;
        }

        .cta-btn-ca {
          background: #0A1628;
          color: #C9A84C;
          border: 1px solid #0A1628;
          padding: 0.95rem 2rem;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          text-decoration: none;
        }
        .cta-btn-ca:hover {
          background: #C9A84C;
          color: #0A1628;
          border-color: #C9A84C;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201, 168, 76, 0.25);
        }

        .modal-overlay-ca {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(10, 22, 40, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: fadeInCa 0.3s ease;
        }
        .modal-content-ca {
          background: #FFFFFF;
          border: 2px solid #C9A84C;
          width: 90%;
          max-width: 580px;
          padding: 2.5rem;
          position: relative;
          box-shadow: 0 30px 60px rgba(10, 22, 40, 0.25);
          animation: slideUpCa 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-close-btn-ca {
          position: absolute;
          top: 1.2rem;
          right: 1.2rem;
          background: transparent;
          border: none;
          color: #0A1628;
          cursor: pointer;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-close-btn-ca:hover {
          color: #B8922A;
        }
        @keyframes fadeInCa {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUpCa {
          from { transform: translateY(20px) scale(0.96); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }

        .footer-ca {
          background: #0A1628;
          padding: 1.5rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 2px solid #B8922A;
        }
        .footer-left-ca {
          font-size: 12px;
          color: #8EA3C3;
        }
        .footer-left-ca strong {
          color: #E8D5A0;
        }
        .footer-right-ca {
          font-size: 11px;
          color: #8EA3C3;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .hero-ca {
            grid-template-columns: 1fr;
          }
          .hero-img-ca {
            border-left: none;
            border-top: 1px solid #E8E0D0;
            height: 300px;
          }
          .services-grid-ca, .team-grid-ca, .contact-grid-ca {
            grid-template-columns: 1fr;
          }
          .stats-bar-ca {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-ca {
            border-bottom: 1px solid #1F3660;
          }
          .stat-ca:nth-child(even) {
            border-right: none;
          }
          .navbar-ca, .footer-ca {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          .nav-links-ca {
            flex-wrap: wrap;
            justify-content: center;
            padding-right: 0;
          }
          .clients-inner-ca {
            grid-template-columns: repeat(2, 1fr);
          }
          .eng-row-ca {
            grid-template-columns: 30px 1fr auto;
          }
          .eng-yr-ca {
            display: none;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <div className="navbar-ca">
        <div className="nav-brand-ca">
          <div className="nav-logo-ca">{logoAcronym}</div>
          <div className="nav-name-ca">{name || 'Sharma & Associates'} <span>· CA</span></div>
        </div>
        <div className="nav-links-ca">
          <a href="#services">Services</a>
          <a href="#leadership">Leadership</a>
          <a href="#engagements">Engagements</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="hero-ca">
        <div className="hero-left-ca">
          <div className="hero-eyebrow-ca">{tagline || 'Chartered Accountants · Ahmedabad'}</div>
          <h1>
            Trusted <em>Advisors</em>
            <br />
            for Every
            <br />
            Financial Decision
          </h1>
          <p className="hero-sub-ca">
            {bio || 'Over 25 years of delivering audit, taxation, and strategic advisory excellence to businesses and families across Gujarat and India.'}
          </p>
          <div className="icai-badge-ca">
            <ShieldCheck size={14} />
            <span>ICAI Member No. 123456 · FCA · DISA · UDIN Compliant</span>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <button className="cta-btn-ca" onClick={() => setIsModalOpen(true)}>
              Schedule a Consultation ↗
            </button>
          </div>
        </div>
        <div className="hero-img-ca">
          <img src={profileImage || '/indian_developer.png'} alt={name || 'Managing Partner'} />
        </div>
      </div>

      {/* STATS BAR */}
      <div className="stats-bar-ca">
        {((corporateStats && Array.isArray(corporateStats) && corporateStats.length > 0) 
          ? corporateStats 
          : [
              { value: "800+", label: "Active clients" },
              { value: "25+", label: "Years practice" },
              { value: "98%", label: "Compliance rate" },
              { value: "₹500Cr", label: "Managed annually" }
            ]
        ).map((st, idx) => (
          <div key={idx} className="stat-ca">
            <div className="stat-val-ca">{st.value}</div>
            <div className="stat-lbl-ca">{st.label}</div>
          </div>
        ))}
      </div>

      {/* PRACTICE AREAS */}
      <div className="section-ca alt" id="services">
        <div className="sec-head-ca">
          <span className="sec-num-ca">01</span>
          <h2 className="sec-title-ca">Practice Areas</h2>
          <div className="sec-line-ca"></div>
        </div>
        
        <div className="services-grid-ca">
          {skills && skills.length > 0 ? (
            skills.map((skillGroup, idx) => {
              const categoryNameLower = (skillGroup.category || '').toLowerCase();
              let IconComponent = Briefcase;
              if (categoryNameLower.includes('tax') || categoryNameLower.includes('calculat')) {
                IconComponent = Calculator;
              } else if (categoryNameLower.includes('gst') || categoryNameLower.includes('receipt') || categoryNameLower.includes('invoice')) {
                IconComponent = Receipt;
              } else if (categoryNameLower.includes('audit') || categoryNameLower.includes('shield')) {
                IconComponent = ShieldCheck;
              } else if (categoryNameLower.includes('advis') || categoryNameLower.includes('trend') || categoryNameLower.includes('consult')) {
                IconComponent = TrendingUp;
              }

              return (
                <div key={idx} className="svc-card-ca">
                  <div className="svc-icon-wrap-ca"><IconComponent size={18} /></div>
                  <div className="svc-title-ca">{skillGroup.category}</div>
                  <div className="svc-desc-ca">
                    {skillGroup.tags && skillGroup.tags.join(', ')}
                  </div>
                </div>
              );
            })
          ) : (
            <>
              <div className="svc-card-ca">
                <div className="svc-icon-wrap-ca"><Briefcase size={18} /></div>
                <div className="svc-title-ca">Statutory Audit</div>
                <div className="svc-desc-ca">Company audits under Companies Act 2013, bank audits, concurrent audits for NBFCs and scheduled banks.</div>
              </div>
              <div className="svc-card-ca">
                <div className="svc-icon-wrap-ca"><Calculator size={18} /></div>
                <div className="svc-title-ca">Direct Taxation</div>
                <div className="svc-desc-ca">Income tax planning, ITR filing, scrutiny assessments, appeals before CIT(A) and ITAT tribunals.</div>
              </div>
              <div className="svc-card-ca">
                <div className="svc-icon-wrap-ca"><Receipt size={18} /></div>
                <div className="svc-title-ca">GST Advisory</div>
                <div className="svc-desc-ca">GST registration, GSTR filing, departmental audits, ITC reconciliation, and litigation support.</div>
              </div>
              <div className="svc-card-ca">
                <div className="svc-icon-wrap-ca"><Briefcase size={18} /></div>
                <div className="svc-title-ca">Corporate Law</div>
                <div className="svc-desc-ca">Company incorporation, ROC filings, MCA compliance, secretarial services, and FEMA advisory.</div>
              </div>
              <div className="svc-card-ca">
                <div className="svc-icon-wrap-ca"><TrendingUp size={18} /></div>
                <div className="svc-title-ca">Business Advisory</div>
                <div className="svc-desc-ca">Project reports for bank loans, valuations, M&amp;A due diligence, and financial projections.</div>
              </div>
              <div className="svc-card-ca">
                <div className="svc-icon-wrap-ca"><ShieldCheck size={18} /></div>
                <div className="svc-title-ca">Internal Audit</div>
                <div className="svc-desc-ca">Risk-based internal audits, IFC testing, and management reporting for boards and audit committees.</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* LEADERSHIP */}
      <div className="section-ca" id="leadership">
        <div className="sec-head-ca">
          <span className="sec-num-ca">02</span>
          <h2 className="sec-title-ca">Our Leadership</h2>
          <div className="sec-line-ca"></div>
        </div>
        <div className="team-grid-ca">
          {/* Card 1: Rajesh Sharma (Indian Photo) */}
          <div className="team-card-ca">
            <div className="team-photo-ca">
              <img src={profileImage || '/indian_developer.png'} alt="CA Rajesh Sharma" />
              <div className="team-photo-stripe-ca"></div>
            </div>
            <div className="team-body-ca">
              <div className="team-name-ca">{name || 'CA Rajesh Sharma'}</div>
              <div className="team-role-ca">Managing Partner</div>
              <div className="team-qual-ca">FCA · DISA · 25 yrs experience</div>
              <div className="team-bio-ca">Specialist in statutory audits and corporate taxation. Empanelled with the Reserve Bank of India for bank audits.</div>
            </div>
          </div>

          {/* Card 2: Priya Mehta */}
          <div className="team-card-ca">
            <div className="team-photo-ca">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80" alt="CA Priya Mehta" />
              <div className="team-photo-stripe-ca"></div>
            </div>
            <div className="team-body-ca">
              <div className="team-name-ca">CA Priya Mehta</div>
              <div className="team-role-ca">Partner — GST &amp; Indirect Tax</div>
              <div className="team-qual-ca">ACA · LLB · 14 yrs experience</div>
              <div className="team-bio-ca">Handles GST litigation, departmental audits and customs advisory with expertise in manufacturing sectors.</div>
            </div>
          </div>

          {/* Card 3: Amit Joshi */}
          <div className="team-card-ca">
            <div className="team-photo-ca">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=80" alt="CA Amit Joshi" />
              <div className="team-photo-stripe-ca"></div>
            </div>
            <div className="team-body-ca">
              <div className="team-name-ca">CA Amit Joshi</div>
              <div className="team-role-ca">Partner — Direct Tax</div>
              <div className="team-qual-ca">ACA · DISA · 11 yrs experience</div>
              <div className="team-bio-ca">International taxation, transfer pricing, and ITAT representation for corporate clients across India.</div>
            </div>
          </div>
        </div>
      </div>

      {/* SELECTED ENGAGEMENTS (PROJECTS) */}
      <div className="section-ca alt" id="engagements">
        <div className="sec-head-ca">
          <span className="sec-num-ca">03</span>
          <h2 className="sec-title-ca">Selected Engagements</h2>
          <div className="sec-line-ca"></div>
        </div>
      </div>
      <div className="engagements-ca">
        <div className="eng-list-ca">
          {corporateEngagements.map((eng, idx) => {
            const fallbackImages = [
              'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&auto=format&fit=crop&q=80'
            ];
            const coverImage = eng.images && eng.images.length > 0 && eng.images[0] 
              ? eng.images[0] 
              : fallbackImages[idx % fallbackImages.length];

            return (
              <div 
                className="eng-card-ca" 
                key={idx}
                onClick={() => handleEngagementClick(eng)}
              >
                <div className="eng-card-img-ca">
                  <img src={coverImage} alt={eng.title} />
                  <span className="eng-card-badge-ca">{eng.type}</span>
                </div>
                <div className="eng-card-body-ca">
                  <div className="eng-card-header-ca">
                    <h3 className="eng-card-title-ca">{eng.title}</h3>
                    <span className="eng-card-yr-ca">{eng.year}</span>
                  </div>
                  {eng.description && (
                    <p className="eng-card-desc-ca">
                      {eng.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CLIENTS BAND */}
      <div className="clients-band-ca">
        <div className="clients-inner-ca">
          {corporateVerticals.map((vert, idx) => {
            return (
              <div className="client-cell-ca" key={idx}>
                <div className="client-name-ca">{vert.name}</div>
                <div className="client-sub-ca">{vert.subtext}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="contact-section-ca" id="contact">
        <div className="sec-head-ca">
          <span className="sec-num-ca">04</span>
          <h2 className="sec-title-ca">Get in Touch</h2>
          <div className="sec-line-ca"></div>
        </div>
        
        <div className="contact-grid-ca">
          <div className="contact-left-ca">
            <h2>
              Let's discuss
              <br />
              <em style={{ fontStyle: 'italic', color: '#B8922A' }}>your requirements.</em>
            </h2>
            <p style={{ marginBottom: '2.5rem' }}>Consultations available for audit, tax, GST, corporate, and advisory matters. Serving clients across Gujarat and pan-India.</p>
            <button className="cta-btn-ca" onClick={() => setIsModalOpen(true)}>
              Schedule a Consultation ↗
            </button>
          </div>
          
          <div className="contact-details-ca">
            <div className="contact-row-ca">
              <Phone size={18} />
              <div className="contact-row-text-ca">
                <strong>Phone</strong>
                {corporateContactCards.phone}
              </div>
            </div>
            <div className="contact-row-ca">
              <Mail size={18} />
              <div className="contact-row-text-ca">
                <strong>Email</strong>
                {corporateContactCards.email}
              </div>
            </div>
            {corporateContactCards.linkedin && (
              <div className="contact-row-ca">
                <Mail size={18} />
                <div className="contact-row-text-ca">
                  <strong>LinkedIn</strong>
                  <a
                    href={corporateContactCards.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'underline' }}
                  >
                    {corporateContactCards.linkedin}
                  </a>
                </div>
              </div>
            )}
            <div className="contact-row-ca">
              <MapPin size={18} />
              <div className="contact-row-text-ca">
                <strong>Office</strong>
                {corporateContactCards.office}
              </div>
            </div>
            <div className="contact-row-ca">
              <Clock size={18} />
              <div className="contact-row-text-ca">
                <strong>Hours</strong>
                {corporateContactCards.hours}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer-ca">
        <span className="footer-left-ca">
          <strong>{name || 'Sharma & Associates'}</strong> · Chartered Accountants · Est. 1998
        </span>
        <span className="footer-right-ca">ICAI · MCA · GSTN Registered · Ahmedabad</span>
      </div>

      {/* SECURE WHITE & GOLD LIGHTBOX OVERLAY FORM */}
      {isModalOpen && (
        <div className="modal-overlay-ca" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content-ca" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn-ca" onClick={() => setIsModalOpen(false)} aria-label="Close modal">
              <X size={20} />
            </button>
            <form className="form-ca" onSubmit={handleContactSubmit} style={{ border: 'none', padding: 0 }}>
              <h3 className="form-ca-h3">Request Secure Consultation</h3>
              
              <div className="form-row-ca">
                <label htmlFor="name-input">Full Name / Corporate Entity</label>
                <input 
                  id="name-input"
                  type="text" 
                  placeholder="e.g. Rajesh Patel (Director, ABC Textiles)"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-row-ca">
                <label htmlFor="email-input">Official Email Address</label>
                <input 
                  id="email-input"
                  type="email" 
                  placeholder="e.g. director@abctextiles.com"
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-row-ca">
                <label htmlFor="message-input">Brief Briefing of Consultation Matter</label>
                <textarea 
                  id="message-input"
                  rows="4" 
                  placeholder="Please outline the advisory, statutory audit, or corporate legal assistance required..."
                  value={visitorMessage}
                  onChange={(e) => setVisitorMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              {status.text && (
                <div className={`form-status-ca ${status.type}`}>
                  {status.type === 'error' ? <AlertCircle size={14} /> : <ShieldCheck size={14} />}
                  <span>{status.text}</span>
                </div>
              )}

              <button type="submit" className="submit-btn-ca" disabled={formLoading}>
                {formLoading ? (
                  <>
                    <Loader size={12} className="animate-spin" />
                    <span>Routing Packet...</span>
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    <span>Submit Request ↗</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ENGAGEMENT DETAILS / SCREENSHOTS SLIDESHOW LIGHTBOX MODAL */}
      {selectedEngagement && (
        <div className="modal-overlay-ca" onClick={() => setSelectedEngagement(null)}>
          <div className="modal-content-ca" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '750px', padding: '2.5rem', borderRadius: '8px' }}>
            <button className="modal-close-btn-ca" onClick={() => setSelectedEngagement(null)} aria-label="Close modal">
              <X size={20} />
            </button>
            
            <div style={{ display: 'grid', gridTemplateColumns: selectedEngagement.images && selectedEngagement.images.length > 0 ? '1.1fr 0.9fr' : '1fr', gap: '2rem', marginTop: '1rem' }}>
              
              {/* Left Side: Image Slider */}
              {selectedEngagement.images && selectedEngagement.images.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16/10',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: '1px solid #E8E0D0',
                    background: '#F8F7F4'
                  }}>
                    <img 
                      src={selectedEngagement.images[activeImageIndex]} 
                      alt={`${selectedEngagement.title} screenshot`} 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }} 
                    />
                    
                    {selectedEngagement.images.length > 1 && (
                      <>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex(prev => prev === 0 ? selectedEngagement.images.length - 1 : prev - 1);
                          }}
                          style={{
                            position: 'absolute',
                            left: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'rgba(10, 22, 40, 0.75)',
                            border: 'none',
                            color: '#E8D5A0',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '14px',
                            zIndex: 10
                          }}
                        >
                          ‹
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIndex(prev => prev === selectedEngagement.images.length - 1 ? 0 : prev + 1);
                          }}
                          style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'rgba(10, 22, 40, 0.75)',
                            border: 'none',
                            color: '#E8D5A0',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '14px',
                            zIndex: 10
                          }}
                        >
                          ›
                        </button>
                      </>
                    )}
                  </div>
                  
                  {/* Thumbnails indicator row */}
                  {selectedEngagement.images.length > 1 && (
                    <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                      {selectedEngagement.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIndex(idx)}
                          style={{
                            width: '54px',
                            height: '36px',
                            padding: 0,
                            borderRadius: '4px',
                            overflow: 'hidden',
                            border: idx === activeImageIndex ? '2px solid #C9A84C' : '1px solid #E8E0D0',
                            cursor: 'pointer',
                            flexShrink: 0
                          }}
                        >
                          <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {/* Right Side: Engagement Metadata & Info */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="eng-tag-ca" style={{ margin: 0 }}>{selectedEngagement.type}</span>
                    <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 'bold' }}>Year: {selectedEngagement.year}</span>
                  </div>
                  
                  <h3 style={{ 
                    fontFamily: 'Playfair Display, serif', 
                    fontSize: '1.8rem', 
                    color: '#0A1628', 
                    margin: '0 0 10px 0',
                    lineHeight: 1.2
                  }}>
                    {selectedEngagement.title}
                  </h3>
                  
                  <p style={{ 
                    fontSize: '14px', 
                    color: '#4B5563', 
                    lineHeight: 1.6, 
                    margin: '0 0 20px 0',
                    fontWeight: 300
                  }}>
                    {selectedEngagement.description}
                  </p>
                  
                  {selectedEngagement.techStack && selectedEngagement.techStack.length > 0 && (
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6B7280', margin: '0 0 8px 0' }}>Keywords / Expertise</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {selectedEngagement.techStack.map((tech, i) => (
                          <span key={i} style={{
                            fontSize: '11px',
                            background: '#FBF6EC',
                            border: '1px solid #E8E0D0',
                            color: '#B8922A',
                            padding: '3px 8px',
                            fontWeight: 600
                          }}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* External Action Links (Live/GitHub) */}
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  {selectedEngagement.githubUrl && (
                    <a 
                      href={selectedEngagement.githubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      style={{
                        flex: 1,
                        padding: '10px 16px',
                        background: '#FFFFFF',
                        border: '1px solid #0A1628',
                        color: '#0A1628',
                        fontSize: '11px',
                        fontWeight: 700,
                        textAlign: 'center',
                        textDecoration: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#0A1628'; e.currentTarget.style.color = '#FFFFFF'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#FFFFFF'; e.currentTarget.style.color = '#0A1628'; }}
                    >
                      Audit Ledger
                    </a>
                  )}
                  {selectedEngagement.liveUrl && (
                    <a 
                      href={selectedEngagement.liveUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      style={{
                        flex: 1,
                        padding: '10px 16px',
                        background: '#0A1628',
                        border: '1px solid #0A1628',
                        color: '#C9A84C',
                        fontSize: '11px',
                        fontWeight: 700,
                        textAlign: 'center',
                        textDecoration: 'none',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#C9A84C'; e.currentTarget.style.color = '#0A1628'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#0A1628'; e.currentTarget.style.color = '#C9A84C'; }}
                    >
                      Live Portal ↗
                    </a>
                  )}
                </div>
              </div>
              
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorporateCA;
