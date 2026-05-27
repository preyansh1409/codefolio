import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Search, Code2, Terminal, AlertCircle } from 'lucide-react';
import SnippetCard from '../components/SnippetCard';
import './PublicSnippets.css';

const PublicSnippets = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [snippets, setSnippets] = useState([]);
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [profession, setProfession] = useState('');

  const API_URL = 'http://localhost:5000/api';

  const professions = [
    { name: 'All', value: '' },
    { name: 'Frontend Developer', value: 'frontend' },
    { name: 'Backend Developer', value: 'backend' },
    { name: 'Full Stack', value: 'full stack' },
    { name: 'MERN Stack', value: 'mern' },
    { name: 'Hacker', value: 'hacker' },
    { name: 'Cyber Security', value: 'security' },
    { name: 'Doctor', value: 'doctor' },
    { name: 'CA', value: 'ca' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const combinedSearch = [profession, search].filter(Boolean).join(' ');

        let queryParams = new URLSearchParams();
        if (combinedSearch) {
          queryParams.append('search', combinedSearch);
        }

        const headers = {};
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        // 1. Fetch snippets
        const response = await fetch(`${API_URL}/snippets?${queryParams.toString()}`, {
          headers,
        });
        const data = await response.json();

        if (data.success) {
          setSnippets(data.snippets);
        }

        // 2. Fetch matching developer portfolios
        if (combinedSearch) {
          const responsePortfolios = await fetch(`${API_URL}/auth/portfolios?search=${encodeURIComponent(combinedSearch)}`);
          const dataPortfolios = await responsePortfolios.json();
          if (dataPortfolios.success) {
            setPortfolios(dataPortfolios.portfolios);
          }
        } else {
          // If no search is active, show ALL public portfolios to make the page alive!
          const responsePortfolios = await fetch(`${API_URL}/auth/portfolios`);
          const dataPortfolios = await responsePortfolios.json();
          if (dataPortfolios.success) {
            setPortfolios(dataPortfolios.portfolios);
          }
        }
      } catch (error) {
        console.error('Error fetching search data:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search typing
    const delayDebounce = setTimeout(() => {
      fetchData();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [search, profession, token]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const query = search.trim().toLowerCase();
      if (['minimalist', 'cyberpunk', 'corporate'].includes(query)) {
        navigate(`/${query}`);
      }
    }
  };

  return (
    <div className="container explore-page">
      <header className="hero-section">
        <h1 className="hero-title">
          Discover & Hire <span className="gradient-text">Premium Talent</span>
        </h1>
        <p className="hero-subtitle">
          CodeFolio is a curated showcase to discover, connect, and collaborate with elite developers, cybersecurity engineers, and corporate consultants.
        </p>
      </header>

      <section className="search-filter-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ width: '100%' }}>
          <div className="search-box-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="Search elite professionals by name, bio, or skills (e.g., frontend, ca, security)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          {['minimalist', 'cyberpunk', 'corporate'].includes(search.trim().toLowerCase()) && (
            <div 
              onClick={() => navigate(`/${search.trim().toLowerCase()}`)}
              style={{
                marginTop: '10px',
                padding: '12px 18px',
                background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.06) 0%, rgba(147, 51, 234, 0.03) 100%)',
                border: '1px solid rgba(79, 70, 229, 0.25)',
                borderRadius: '8px',
                fontSize: '14px',
                color: 'var(--color-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease',
                fontFamily: 'var(--font-sans)',
                boxShadow: '0 4px 15px rgba(79, 70, 229, 0.05)'
              }}
              className="portfolio-quick-link"
              onMouseEnter={(e) => {
                e.currentTarget.style.border = '1px solid rgba(79, 70, 229, 0.5)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(147, 51, 234, 0.06) 100%)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(79, 70, 229, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = '1px solid rgba(79, 70, 229, 0.25)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(79, 70, 229, 0.06) 0%, rgba(147, 51, 234, 0.03) 100%)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(79, 70, 229, 0.05)';
              }}
            >
              <span>💡 Press <strong>Enter</strong> or click here to view the live <strong style={{ color: 'var(--color-secondary)' }}>{search.trim().toLowerCase()}</strong> portfolio showcase!</span>
              <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.05em', color: 'var(--color-secondary)' }}>View Portfolio →</span>
            </div>
          )}
        </div>

        <div className="language-chips">
          {professions.map((prof) => (
            <button
              key={prof.name}
              className={`chip ${profession === prof.value ? 'active' : ''}`}
              onClick={() => setProfession(prof.value)}
            >
              {prof.name}
            </button>
          ))}
        </div>
      </section>

      {/* Dynamic Portfolios Showcase Search Results */}
      {portfolios.length > 0 && (
        <section className="portfolio-search-results" style={{ marginBottom: '3.5rem', animation: 'fadeIn 0.3s ease' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--color-text)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', boxShadow: '0 0 10px var(--color-primary)' }}></span>
            {search || profession ? `Matching Developer Portfolios (${portfolios.length})` : `Discover Creator Portfolios (${portfolios.length})`}
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem'
          }}>
            {portfolios.map((portfolio) => (
              <div 
                key={portfolio._id}
                onClick={() => navigate(`/${portfolio.username}`)}
                style={{
                  background: 'var(--bg-card)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(142, 136, 126, 0.04)'
                }}
                className="portfolio-search-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.border = '1px solid rgba(79, 70, 229, 0.35)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-neon-lg)';
                  e.currentTarget.style.background = 'var(--bg-card-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.border = '1px solid var(--border-color)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(142, 136, 126, 0.04)';
                  e.currentTarget.style.background = 'var(--bg-card)';
                }}
              >
                {/* Subtle top indicator bar styled dynamically to match the profile template theme */}
                <div style={{
                  position: 'absolute',
                  top: '0', right: '0',
                  width: '70px', height: '3px',
                  background: portfolio.selectedTemplate?.startsWith('cyberpunk') ? '#00b8d4' : portfolio.selectedTemplate?.startsWith('corporate') ? '#b57c1e' : '#e65100'
                }}></div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  <img 
                    src={portfolio.profileImage || portfolio.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'} 
                    alt={portfolio.name}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--border-color)'
                    }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--color-text)', margin: 0, letterSpacing: '0.01em' }}>{portfolio.name}</h3>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>@{portfolio.username}</span>
                  </div>
                </div>

                <p style={{ 
                  fontSize: '0.82rem', 
                  color: 'var(--color-text-muted)', 
                  lineHeight: '1.55', 
                  margin: 0, 
                  minHeight: '38px', 
                  overflow: 'hidden', 
                  display: '-webkit-box', 
                  WebkitLineClamp: 2, 
                  WebkitBoxOrient: 'vertical' 
                }}>
                  {portfolio.tagline || portfolio.bio}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    padding: '3px 9px',
                    borderRadius: '4px',
                    fontWeight: '700',
                    background: portfolio.selectedTemplate?.startsWith('cyberpunk') ? 'rgba(0, 180, 216, 0.08)' : portfolio.selectedTemplate?.startsWith('corporate') ? 'rgba(212, 163, 89, 0.08)' : 'rgba(238, 108, 77, 0.08)',
                    color: portfolio.selectedTemplate?.startsWith('cyberpunk') ? '#0077b6' : portfolio.selectedTemplate?.startsWith('corporate') ? '#b57c1e' : '#d94e34',
                    border: portfolio.selectedTemplate?.startsWith('cyberpunk') ? '1px solid rgba(0, 180, 216, 0.2)' : portfolio.selectedTemplate?.startsWith('corporate') ? '1px solid rgba(212, 163, 89, 0.2)' : '1px solid rgba(238, 108, 77, 0.2)'
                  }}>
                    {portfolio.selectedTemplate?.startsWith('cyberpunk') ? 'Cyberpunk' : portfolio.selectedTemplate?.startsWith('corporate') ? 'Corporate' : 'Minimalist'}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    View Profile →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
        </div>
      ) : snippets.length > 0 ? (
        <div className="snippets-grid">
          {snippets.map((snippet) => (
            <SnippetCard key={snippet._id} snippet={snippet} />
          ))}
        </div>
      ) : portfolios.length === 0 ? (
        <div className="empty-state">
          <AlertCircle className="empty-state-icon" size={48} />
          <h3 className="empty-state-title">No portfolios or snippets found</h3>
          <p className="empty-state-desc">
            Try adjusting your search criteria or select another profession category.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setSearch('');
              setProfession('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default PublicSnippets;
