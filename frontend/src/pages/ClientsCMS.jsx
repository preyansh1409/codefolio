import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, 
  CloudLightning, 
  CheckCircle2, 
  AlertCircle,
  Plus,
  Trash2,
  Sparkles,
  GripVertical
} from 'lucide-react';
import './ClientsCMS.css';

const DEFAULT_VERTICALS = [
  { name: "Manufacturing", subtext: "MSME · Large Corp" },
  { name: "Real Estate", subtext: "Builders · Developers" },
  { name: "Healthcare", subtext: "Hospitals · Clinics" },
  { name: "Trading & Export", subtext: "Importers · Exporters" }
];

const ClientsCMS = () => {
  const { user, updateProfile } = useAuth();

  const [verticals, setVerticals] = useState(DEFAULT_VERTICALS);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    if (user && user.corporateVerticals && Array.isArray(user.corporateVerticals) && user.corporateVerticals.length > 0) {
      setVerticals(user.corporateVerticals);
    }
  }, [user]);

  const handleChange = (index, field, value) => {
    const updated = [...verticals];
    updated[index] = { ...updated[index], [field]: value };
    setVerticals(updated);
  };

  const handleAddRow = () => {
    setVerticals([...verticals, { name: '', subtext: '' }]);
  };

  const handleRemoveRow = (index) => {
    if (verticals.length <= 1) return;
    setVerticals(verticals.filter((_, i) => i !== index));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const cleaned = verticals.filter(v => v.name.trim());
    if (cleaned.length === 0) {
      setError('Please add at least one industry / client sector.');
      return;
    }
    setSyncing(true);
    setSuccess('');
    setError('');
    const result = await updateProfile({ corporateVerticals: cleaned });
    setTimeout(() => {
      setSyncing(false);
      if (result.success) {
        setSuccess('Client industries successfully synced with database!');
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError(result.message || 'Failed to save. Please try again.');
      }
    }, 850);
  };

  // Dark band color for each card index
  const accentColors = ['#C9A84C', '#60a5fa', '#34d399', '#fb7185', '#a78bfa', '#f59e0b'];

  return (
    <div className="clients-cms-page animate-fade-in">
      <div className="clients-cms-header">
        <h1 className="clients-cms-title">
          <Building2 className="title-icon" size={28} />
          Client Industries
        </h1>
        <p className="clients-cms-subtitle">
          Edit the industry sectors displayed in the dark band on your corporate portfolio page.
        </p>
      </div>

      {success && (
        <div className="clients-alert success-alert">
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="clients-alert error-alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* LIVE PREVIEW */}
      <div className="clients-preview-band">
        <div className="preview-band-tag">
          <span className="live-pulse" />
          LIVE PREVIEW — DARK BAND
        </div>
        <div className="clients-preview-inner">
          {verticals.map((v, idx) => (
            <div className="clients-preview-cell" key={idx}>
              <div className="clients-preview-name" style={{ color: accentColors[idx % accentColors.length] }}>
                {v.name || '—'}
              </div>
              <div className="clients-preview-sub">{v.subtext || '—'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* EDITOR FORM */}
      <form onSubmit={handleSave} className="clients-form">
        <div className="clients-rows-list">
          {verticals.map((v, idx) => (
            <div className="clients-row-card" key={idx}>
              <div className="row-card-accent" style={{ background: accentColors[idx % accentColors.length] }} />
              
              <div className="row-number">
                <GripVertical size={16} className="grip-icon" />
                <span>{String(idx + 1).padStart(2, '0')}</span>
              </div>

              <div className="row-fields">
                <div className="row-field-group">
                  <label className="row-label">Industry / Sector Name</label>
                  <input
                    type="text"
                    className="row-input"
                    value={v.name}
                    onChange={(e) => handleChange(idx, 'name', e.target.value)}
                    placeholder="e.g. Manufacturing"
                    required
                  />
                </div>
                <div className="row-field-group">
                  <label className="row-label">Subtitle / Description</label>
                  <input
                    type="text"
                    className="row-input"
                    value={v.subtext}
                    onChange={(e) => handleChange(idx, 'subtext', e.target.value)}
                    placeholder="e.g. MSME · Large Corp"
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn-remove-row"
                onClick={() => handleRemoveRow(idx)}
                disabled={verticals.length <= 1}
                title="Remove row"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <button type="button" className="btn-add-row" onClick={handleAddRow}>
          <Plus size={16} />
          <span>Add Industry Sector</span>
        </button>

        <div className="clients-cms-actions">
          <button type="submit" disabled={syncing} className={`btn-sync-clients ${syncing ? 'syncing' : ''}`}>
            {syncing ? (
              <>
                <CloudLightning className="animate-spin-fast" size={18} />
                <span>Syncing with Database...</span>
              </>
            ) : (
              <>
                <CloudLightning size={18} />
                <span>Save & Sync Clients</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientsCMS;
