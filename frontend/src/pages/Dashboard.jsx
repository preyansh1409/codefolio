import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Eye, 
  User, 
  Code2, 
  Globe, 
  AlertTriangle,
  Mail,
  FolderGit2,
  Sliders,
  ArrowRight
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user, token, updateProfile } = useAuth();
  const [projectsCount, setProjectsCount] = useState(0);
  const [messagesCount, setMessagesCount] = useState(0);
  const [viewsCount, setViewsCount] = useState(user?.views || 0);
  const [loading, setLoading] = useState(true);

  // Profile Form State
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [password, setPassword] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);

  const navigate = useNavigate();
  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    if (user) {
      setName(user.name);
      setBio(user.bio || '');
    }
  }, [user]);

  const getSkillsCount = () => {
    if (!user?.skills) return 0;
    return Object.values(user.skills).reduce((acc, curr) => acc + (Array.isArray(curr) ? curr.length : 0), 0);
  };

  const fetchDashboardData = async () => {
    if (!token) return;
    setLoading(true);
    try {
      // Fetch user's showcase projects count
      const projectsRes = await fetch(`${API_URL}/projects`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const projectsData = await projectsRes.json();
      if (projectsData.success) {
        setProjectsCount(projectsData.projects.length);
      }

      // Fetch contact messages count
      const messagesRes = await fetch(`${API_URL}/auth/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const messagesData = await messagesRes.json();
      if (messagesData.success) {
        setMessagesCount(messagesData.messages.length);
      }

      // Fetch fresh profile info to get updated views
      const profileRes = await fetch(`${API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const profileData = await profileRes.json();
      if (profileData.success) {
        setViewsCount(profileData.views || 0);
      }
    } catch (err) {
      console.error('Error fetching dashboard statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');
    setProfileLoading(true);

    const updateData = { name, bio };
    if (password) {
      if (password.length < 6) {
        setProfileError('Password must be at least 6 characters');
        setProfileLoading(false);
        return;
      }
      updateData.password = password;
    }

    const result = await updateProfile(updateData);
    setProfileLoading(false);

    if (result.success) {
      setProfileSuccess('Profile updated successfully!');
      setPassword('');
      setTimeout(() => setProfileSuccess(''), 4000);
    } else {
      setProfileError(result.message || 'Failed to update profile');
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="container dashboard-page">
      <header className="dashboard-header">
        <h1 className="dashboard-title">CodeFolio Workspace</h1>
        <p className="dashboard-subtitle">Configure your public professional portfolio website, manage showcase projects, and update your developer skills.</p>
      </header>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div className="dashboard-grid">
            {/* Main Workspace Management Column */}
            <div>
              {/* Stats Overview */}
              <div className="stats-container">
                <Link to="/projects" className="stats-card-premium projects-card">
                  <div className="stats-icon-wrapper purple-theme">
                    <FolderGit2 size={20} />
                  </div>
                  <div className="stats-num">{projectsCount}</div>
                  <div className="stats-label">Total Projects</div>
                </Link>

                <Link to="/skills" className="stats-card-premium skills-card">
                  <div className="stats-icon-wrapper emerald-theme">
                    <Sliders size={20} />
                  </div>
                  <div className="stats-num">{getSkillsCount()}</div>
                  <div className="stats-label">Total Skills</div>
                </Link>

                <div className="stats-card-premium views-card">
                  <div className="stats-icon-wrapper blue-theme">
                    <Eye size={20} />
                  </div>
                  <div className="stats-num" style={{ color: 'var(--color-text)' }}>{viewsCount}</div>
                  <div className="stats-label">Portfolio Views</div>
                </div>

                <Link to="/messages" className="stats-card-premium messages-card">
                  <div className="stats-icon-wrapper rose-theme">
                    <Mail size={20} />
                  </div>
                  <div className="stats-num">{messagesCount}</div>
                  <div className="stats-label">Inbox Messages</div>
                </Link>

                <a 
                  href={`/${user?.username || 'corporate'}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="stats-card-premium portfolio-card-link"
                >
                  <div className="stats-icon-wrapper gold-theme">
                    <Globe size={20} />
                  </div>
                  <div className="stats-num" style={{ fontSize: '20px', margin: '6px 0 4px', color: '#fbbf24', textShadow: 'none' }}>Launch</div>
                  <div className="stats-label">View Portfolio</div>
                </a>
              </div>

              {/* Quick Access CMS Hub */}
              <div className="section-title" style={{ marginTop: '12px' }}>
                <span>Workspace Management Hub</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginTop: '8px' }}>
                {/* Projects CMS Card */}
                <div className="cms-hub-card projects-hub">
                  <div className="cms-hub-header">
                    <div className="cms-hub-icon-box">
                      <Code2 size={20} />
                    </div>
                    <h4 className="cms-hub-title">Projects CMS</h4>
                  </div>
                  <p className="cms-hub-desc">
                    Showcase your work! Build, edit, and organize the list of engineering showcase items that display on your public portfolio.
                  </p>
                  <Link to="/projects" className="cms-hub-btn btn-primary-glow">
                    <span>Manage Projects</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

                {/* Services / Skills CMS Card */}
                <div className="cms-hub-card skills-hub">
                  <div className="cms-hub-header">
                    <div className="cms-hub-icon-box">
                      <Sliders size={20} />
                    </div>
                    <h4 className="cms-hub-title">Services / Skills</h4>
                  </div>
                  <p className="cms-hub-desc">
                    Structure your technical skillsets or professional services. Define custom practice area categories and specify detailed offerings.
                  </p>
                  <Link to="/skills" className="cms-hub-btn btn-secondary-glow">
                    <span>Manage Services / Skills</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Profile sidebar Column */}
            <div>
              <div className="profile-card">
                <div className="profile-avatar-container">
                  <div className="profile-avatar-large">
                    {getInitials(user?.name)}
                  </div>
                  <h3 className="profile-name">{user?.name}</h3>
                  <p className="profile-email">{user?.email}</p>
                </div>

                {profileSuccess && <div className="profile-success-msg">{profileSuccess}</div>}
                {profileError && (
                  <div className="auth-error" style={{ fontSize: '13px', padding: '10px' }}>
                    <AlertTriangle size={14} />
                    <span>{profileError}</span>
                  </div>
                )}

                <form onSubmit={handleProfileUpdate}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="profile-name">Workspace Display Name</label>
                    <input
                      id="profile-name"
                      type="text"
                      className="form-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="profile-bio">Bio description</label>
                    <textarea
                      id="profile-bio"
                      className="form-input"
                      style={{ minHeight: '80px', resize: 'vertical' }}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell other developers about yourself..."
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: '24px' }}>
                    <label className="form-label" htmlFor="profile-password">Update Password</label>
                    <input
                      id="profile-password"
                      type="password"
                      className="form-input"
                      placeholder="Leave blank to keep current"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-profile-save"
                    disabled={profileLoading}
                  >
                    {profileLoading ? 'Saving changes...' : 'Save Profile'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
