import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Github from '../components/icons/Github';
import { 
  User, 
  FileText, 
  MapPin, 
  Image, 
  Bookmark, 
  Save, 
  CheckCircle, 
  AlertTriangle,
  Globe,
  Lock,
  X,
  Phone,
  Mail,
  Clock,
  Building
} from 'lucide-react';
import './ProfileCMS.css';

const ProfileCMS = () => {
  const { user, updateProfile, loading } = useAuth();
  
  // CMS Fields Form State
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [tagline, setTagline] = useState('');
  const [location, setLocation] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('minimal');
  const [activeTab, setActiveTab] = useState('minimalist');
  const [username, setUsername] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Contact Information state
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactLinkedin, setContactLinkedin] = useState('');
  const [contactGithub, setContactGithub] = useState('');
  const [contactOffice, setContactOffice] = useState('');
  const [contactHours, setContactHours] = useState('');

  // Status and Confirmation hooks
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setUploadingImage(true);
    setError('');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/auth/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ image: reader.result }),
        });

        const data = await response.json();
        if (data.success) {
          setProfileImage(data.url);
          setSuccess('Profile image successfully uploaded!');
          setTimeout(() => setSuccess(''), 3000);
        } else {
          setError(data.message || 'Image upload failed.');
        }
      } catch (err) {
        console.error(err);
        setError('Network error: Unable to contact upload server.');
      } finally {
        setUploadingImage(false);
      }
    };
  };

  // Fetch / Populate existing Mongoose profile data on mount or user change
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
      setProfileImage(user.profileImage || '');
      setResumeUrl(user.resumeUrl || '');
      setTagline(user.tagline || '');
      setLocation(user.location || '');
      const currentTemplate = user.selectedTemplate || 'minimal';
      setSelectedTemplate(currentTemplate);
      setUsername(user.username || '');

      // Populate contact info fields
      if (user.contactInfo) {
        setContactPhone(user.contactInfo.phone || '');
        setContactEmail(user.contactInfo.email || '');
        setContactLinkedin(user.contactInfo.linkedin || '');
        setContactGithub(user.contactInfo.github || '');
        setContactOffice(user.contactInfo.office || '');
        setContactHours(user.contactInfo.hours || '');
      }
      
      // Auto-set the active category tab
      if (currentTemplate.startsWith('cyberpunk')) {
        setActiveTab('cyberpunk');
      } else if (currentTemplate.startsWith('corporate')) {
        setActiveTab('corporate');
      } else {
        setActiveTab('minimalist');
      }
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setSaving(true);

    if (!name.trim()) {
      setError('Full Name is required');
      setSaving(false);
      return;
    }

    if (!username.trim()) {
      setError('Username slug is required for dynamic portfolio routing');
      setSaving(false);
      return;
    }

    const profileData = {
      name,
      bio,
      profileImage,
      resumeUrl,
      tagline,
      location,
      selectedTemplate,
      username,
      contactInfo: {
        phone: contactPhone,
        email: contactEmail,
        linkedin: contactLinkedin,
        github: contactGithub,
        office: contactOffice,
        hours: contactHours
      }
    };

    // Save profile configurations securely to MongoDB
    const result = await updateProfile(profileData);
    setSaving(false);

    if (result.success) {
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 4000);
    } else {
      setError(result.message || 'Failed to update profile configuration');
    }
  };

  const getInitials = (val) => {
    if (!val) return 'U';
    return val
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="profile-cms-page">
      <header className="profile-cms-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 className="profile-cms-title">Edit Profile</h1>
            <p className="profile-cms-subtitle">
              Configure and update your developer identity metadata which feeds directly into your public portfolio space.
            </p>
          </div>
          {user && (
            <Link 
              to={`/${user.username || ''}`} 
              target="_blank"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#60a5fa',
                padding: '10px 20px',
                borderRadius: '10px',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                e.target.style.borderColor = 'rgba(59, 130, 246, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <Globe size={14} />
              <span>Live Portfolio</span>
            </Link>
          )}
        </div>
      </header>

      {success && (
        <div className="profile-cms-alert-success">
          <CheckCircle size={18} />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="profile-cms-alert-error">
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="profile-cms-card">
        {/* AVATAR DYNAMIC FRAME PREVIEW */}
        <div className="profile-cms-avatar-section">
          {profileImage ? (
            <img 
              src={profileImage} 
              alt="Developer display avatar" 
              className="profile-cms-avatar-preview"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <div className="profile-cms-avatar-placeholder">
              {getInitials(name)}
            </div>
          )}
          <div className="profile-cms-avatar-info">
            <h4>{name || 'Developer Name'}</h4>
            <p>{tagline || 'Your tagline will be shown here'}</p>
          </div>
        </div>

        {/* CMS INPUTS GRID */}
        <div className="profile-cms-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="full-name">Full Name</label>
            <div className="profile-cms-input-group">
              <User size={18} className="profile-cms-input-icon" />
              <input 
                id="full-name"
                type="text"
                className="profile-cms-input"
                placeholder="Ada Lovelace"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={!isEditing}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tagline">Tagline / Title Headline</label>
            <div className="profile-cms-input-group">
              <Bookmark size={18} className="profile-cms-input-icon" />
              <input 
                id="tagline"
                type="text"
                className="profile-cms-input"
                placeholder="Senior Full Stack Engineer"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <div className="profile-cms-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="avatar-url">Profile Image / Avatar</label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div className="profile-cms-input-group" style={{ flexGrow: 1, marginBottom: 0 }}>
                <Image size={18} className="profile-cms-input-icon" />
                <input 
                  id="avatar-url"
                  type="text"
                  className="profile-cms-input"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={profileImage}
                  onChange={(e) => setProfileImage(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <label 
                style={{
                  background: isEditing ? '#111827' : 'rgba(255, 255, 255, 0.02)',
                  color: isEditing ? '#ffffff' : '#64748b',
                  border: isEditing ? '1px solid #374151' : '1px solid rgba(255, 255, 255, 0.05)',
                  padding: '10px 16px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: (!isEditing || uploadingImage) ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  height: '42px',
                  boxSizing: 'border-box',
                  opacity: isEditing ? 1 : 0.6
                }}
              >
                {uploadingImage ? 'Uploading...' : 'Upload Local'}
                <input 
                  type="file" 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                  onChange={handleImageUpload} 
                  disabled={!isEditing || uploadingImage} 
                />
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="resume-url">Resume/CV URL</label>
            <div className="profile-cms-input-group">
              <FileText size={18} className="profile-cms-input-icon" />
              <input 
                id="resume-url"
                type="text"
                className="profile-cms-input"
                placeholder="https://cloud.resume.pdf"
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="location">Geographic Location</label>
          <div className="profile-cms-input-group">
            <MapPin size={18} className="profile-cms-input-icon" />
            <input 
              id="location"
              type="text"
              className="profile-cms-input"
              placeholder="San Francisco, CA"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={!isEditing}
            />
          </div>
        </div>

        {/* CUSTOM USERNAME SLUG INPUT */}
        <div className="form-group" style={{ marginBottom: '24px' }}>
          <label className="form-label" htmlFor="username">Customized Portfolio Username Slug Link</label>
          <div className="profile-cms-input-group">
            <span style={{ padding: '0 12px', color: '#64748b', fontSize: '14px', background: 'rgba(255, 255, 255, 0.03)', height: '100%', display: 'flex', alignItems: 'center', borderRight: '1px solid rgba(255, 255, 255, 0.08)' }}>
              localhost:5173/
            </span>
            <input 
              id="username"
              type="text"
              className="profile-cms-input"
              style={{ borderLeft: 'none', borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
              disabled={!isEditing}
              required
            />
          </div>
          <p style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>
            Choose a unique URL slug containing only lowercase letters, numbers, hyphens, or underscores.
          </p>
        </div>

        <div className="form-group" style={{ marginBottom: '24px' }}>
          <label className="form-label" htmlFor="bio">Professional Biography</label>
          <textarea 
            id="bio"
            className="profile-cms-input profile-cms-textarea"
            placeholder="Introduce yourself to other developers and companies..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            disabled={!isEditing}
          />
        </div>

        {/* CONTACT INFORMATION CARD */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '18px',
            paddingBottom: '14px',
            borderBottom: '1px solid var(--color-border, rgba(255,255,255,0.08))'
          }}>
            <Phone size={18} style={{ color: '#c9a84c' }} />
            <span style={{ fontWeight: 800, fontSize: '13px', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--color-text-main, #f8fafc)' }}>Contact Information</span>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted, #94a3b8)', marginLeft: '4px' }}>— shown on corporate template contact section</span>
          </div>
          <div className="profile-cms-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-phone">Phone Number(s)</label>
              <div className="profile-cms-input-group">
                <Phone size={18} className="profile-cms-input-icon" />
                <input
                  id="contact-phone"
                  type="text"
                  className="profile-cms-input"
                  placeholder="+91 99099 12345 · +91 79 2658 7890"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">Contact Email</label>
              <div className="profile-cms-input-group">
                <Mail size={18} className="profile-cms-input-icon" />
                <input
                  id="contact-email"
                  type="email"
                  className="profile-cms-input"
                  placeholder="info@sharmaassociates.in"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>
          <div className="profile-cms-grid" style={{ marginTop: '-8px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-linkedin">LinkedIn / Linkdin URL</label>
              <div className="profile-cms-input-group">
                <Globe size={18} className="profile-cms-input-icon" />
                <input
                  id="contact-linkedin"
                  type="url"
                  className="profile-cms-input"
                  placeholder="https://www.linkedin.com/in/your-profile"
                  value={contactLinkedin}
                  onChange={(e) => setContactLinkedin(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-github">GitHub URL</label>
              <div className="profile-cms-input-group">
                <Github size={18} className="profile-cms-input-icon" />
                <input
                  id="contact-github"
                  type="url"
                  className="profile-cms-input"
                  placeholder="https://github.com/your-username"
                  value={contactGithub}
                  onChange={(e) => setContactGithub(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>
          <div className="profile-cms-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-office">Office Address</label>
              <div className="profile-cms-input-group">
                <Building size={18} className="profile-cms-input-icon" />
                <input
                  id="contact-office"
                  type="text"
                  className="profile-cms-input"
                  placeholder="304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009"
                  value={contactOffice}
                  onChange={(e) => setContactOffice(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-hours">Office Hours</label>
              <div className="profile-cms-input-group">
                <Clock size={18} className="profile-cms-input-icon" />
                <input
                  id="contact-hours"
                  type="text"
                  className="profile-cms-input"
                  placeholder="Mon-Sat: 9.30 AM - 7.00 PM"
                  value={contactHours}
                  onChange={(e) => setContactHours(e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>
        </div>
        {!isEditing ? (
          <button 
            type="button" 
            className="profile-cms-save-btn"
            onClick={() => setIsEditing(true)}
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: '#ffffff',
              boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
              cursor: 'pointer'
            }}
          >
            <span>Edit Profile</span>
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
            <button 
              type="submit" 
              className="profile-cms-save-btn"
              disabled={saving || loading}
              style={{ 
                flex: 1, 
                margin: 0, 
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Save size={18} />
              <span>{saving ? 'Saving...' : 'Save Profile'}</span>
            </button>
            <button 
              type="button" 
              className="profile-cms-save-btn"
              onClick={() => {
                if (user) {
                  setName(user.name || '');
                  setBio(user.bio || '');
                  setProfileImage(user.profileImage || '');
                  setResumeUrl(user.resumeUrl || '');
                  setTagline(user.tagline || '');
                  setLocation(user.location || '');
                  setUsername(user.username || '');
                  if (user.contactInfo) {
                    setContactPhone(user.contactInfo.phone || '');
                    setContactEmail(user.contactInfo.email || '');
                    setContactLinkedin(user.contactInfo.linkedin || '');
                    setContactGithub(user.contactInfo.github || '');
                    setContactOffice(user.contactInfo.office || '');
                    setContactHours(user.contactInfo.hours || '');
                  }
                }
                setIsEditing(false);
              }}
              style={{
                flex: 1,
                margin: 0,
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ef4444',
                cursor: 'pointer'
              }}
            >
              <span>Cancel</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default ProfileCMS;
