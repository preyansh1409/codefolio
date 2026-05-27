import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  TrendingUp, 
  Users, 
  Percent, 
  Award, 
  CloudLightning, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import './ExperienceCMS.css';

const ExperienceCMS = () => {
  const { user, updateProfile } = useAuth();
  
  // Local state for the 4 stats metrics
  const [stats, setStats] = useState([
    { value: '800+', label: 'Active clients' },
    { value: '25+', label: 'Years practice' },
    { value: '98%', label: 'Compliance rate' },
    { value: '₹500Cr', label: 'Managed annually' }
  ]);

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [syncing, setSyncing] = useState(false);

  // Sync state from context on mount/load
  useEffect(() => {
    if (user && user.corporateStats && Array.isArray(user.corporateStats) && user.corporateStats.length > 0) {
      setStats(user.corporateStats);
    }
  }, [user]);

  // Handle single stat field updates
  const handleStatChange = (index, field, value) => {
    const newStats = [...stats];
    newStats[index] = {
      ...newStats[index],
      [field]: value
    };
    setStats(newStats);
  };

  // Sync to backend DB using auth context's updateProfile method
  const handleSaveStats = async (e) => {
    e.preventDefault();
    setSyncing(true);
    setSuccess('');
    setError('');

    // Call updateProfile API
    const result = await updateProfile({ corporateStats: stats });
    
    // Premium delayed transition feel
    setTimeout(() => {
      setSyncing(false);
      if (result.success) {
        setSuccess('Firm stats successfully synchronized with database!');
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError(result.message || 'Failed to sync stats with MongoDB database.');
      }
    }, 850);
  };

  // Dynamic preview helper icons
  const getIconForIndex = (idx) => {
    switch (idx) {
      case 0: return <Users size={24} className="stat-preview-icon index-0" />;
      case 1: return <Award size={24} className="stat-preview-icon index-1" />;
      case 2: return <Percent size={24} className="stat-preview-icon index-2" />;
      case 3: return <TrendingUp size={24} className="stat-preview-icon index-3" />;
      default: return <HelpCircle size={24} className="stat-preview-icon" />;
    }
  };

  return (
    <div className="experience-cms-page animate-fade-in">
      <div className="experience-cms-header">
        <h1 className="experience-cms-title">
          <Sparkles className="title-icon" size={28} />
          Firm Experience Statistics
        </h1>
        <p className="experience-cms-subtitle">
          Configure the four key performance indicators (KPIs) shown on your corporate landing page stats bar.
        </p>
      </div>

      {success && (
        <div className="alert-box success-alert flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="alert-box error-alert flex items-center gap-2">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSaveStats} className="experience-cms-form">
        
        {/* REAL-TIME PORTFOLIO PREVIEW BANNER */}
        <div className="experience-cms-preview-banner">
          <div className="preview-tag">
            <span className="live-pulse"></span>
            LIVE PREVIEW BAR
          </div>
          <div className="preview-stats-bar">
            {stats.map((st, idx) => (
              <div key={idx} className="preview-stat-item">
                <div className="preview-stat-header">
                  {getIconForIndex(idx)}
                </div>
                <div className="preview-stat-value">{st.value || '—'}</div>
                <div className="preview-stat-label">{st.label || 'Placeholder'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* INPUT GRID CARDS */}
        <div className="stats-editor-grid">
          {stats.map((st, idx) => (
            <div key={idx} className={`editor-stat-card card-theme-${idx}`}>
              <div className="card-decorator"></div>
              <div className="card-editor-header">
                <span className="card-badge">KPI #{idx + 1}</span>
                {getIconForIndex(idx)}
              </div>
              
              <div className="form-group-kpi">
                <label className="kpi-input-label">Statistic Metric (Value)</label>
                <input 
                  type="text" 
                  value={st.value} 
                  onChange={(e) => handleStatChange(idx, 'value', e.target.value)} 
                  placeholder="e.g. 800+ or 98%"
                  required
                  className="kpi-text-input"
                />
                <span className="kpi-input-tip">Numbers, symbols (e.g. +, %, ₹) or currency labels</span>
              </div>

              <div className="form-group-kpi">
                <label className="kpi-input-label">Descriptive Label</label>
                <input 
                  type="text" 
                  value={st.label} 
                  onChange={(e) => handleStatChange(idx, 'label', e.target.value)} 
                  placeholder="e.g. Active clients"
                  required
                  className="kpi-text-input"
                />
                <span className="kpi-input-tip">Short uppercase subtitle to provide metric context</span>
              </div>
            </div>
          ))}
        </div>

        {/* SYNC ACTIONS FOOTER */}
        <div className="experience-cms-actions">
          <button 
            type="submit" 
            disabled={syncing} 
            className={`btn-sync-stats ${syncing ? 'syncing' : ''}`}
          >
            {syncing ? (
              <>
                <CloudLightning className="animate-spin-fast" size={18} />
                <span>Synchronizing Stats with MongoDB...</span>
              </>
            ) : (
              <>
                <CloudLightning size={18} />
                <span>Save & Sync Experience Stats</span>
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ExperienceCMS;
