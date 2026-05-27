import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowLeft, 
  Copy, 
  Check, 
  Edit, 
  Trash2, 
  Globe, 
  Lock, 
  Calendar, 
  User, 
  Terminal, 
  Tag 
} from 'lucide-react';
import './SnippetDetails.css';

const SnippetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchSnippetDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const headers = {};
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_URL}/snippets/${id}`, {
          headers,
        });
        const data = await response.json();

        if (data.success) {
          setSnippet(data.snippet);
        } else {
          setError(data.message || 'Access denied or snippet not found');
        }
      } catch (err) {
        setError('Network error loading snippet, please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchSnippetDetails();
  }, [id, token]);

  const handleCopyCode = () => {
    if (!snippet) return;
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (!snippet || !token) return;
    if (!window.confirm('Are you sure you want to delete this snippet?')) return;

    try {
      const response = await fetch(`${API_URL}/snippets/${snippet._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();

      if (data.success) {
        navigate('/dashboard');
      } else {
        setError(data.message || 'Failed to delete snippet');
      }
    } catch (err) {
      console.error('Error deleting snippet:', err);
    }
  };

  const getAuthorInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container details-page" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div className="auth-error" style={{ maxWidth: '500px', margin: '0 auto 24px', justifyContent: 'center' }}>
          <span>{error}</span>
        </div>
        <Link to="/" className="btn btn-secondary">
          <ArrowLeft size={16} />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  if (!snippet) return null;

  const isOwner = user && user._id === snippet.user._id;

  return (
    <div className="container details-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-secondary" 
          style={{ padding: '8px 16px', fontSize: '13px' }}
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>

        {isOwner && (
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to={`/edit-snippet/${snippet._id}`} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
              <Edit size={14} className="text-primary" />
              <span>Edit</span>
            </Link>
            <button onClick={handleDelete} className="btn btn-danger" style={{ padding: '8px 16px', fontSize: '13px' }}>
              <Trash2 size={14} />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>

      <div className="details-grid">
        {/* Main Snippet Column */}
        <div className="details-main">
          <header className="details-header">
            <div className="details-title-wrapper">
              <h1 className="details-title">{snippet.title}</h1>
            </div>
            
            <div className="details-meta-row">
              <span className="language-badge">{snippet.language}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {snippet.isPublic ? (
                  <><Globe size={15} /> Public Snippet</>
                ) : (
                  <><Lock size={15} className="text-warning" /> Private Snippet</>
                )}
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={15} />
                <span>Created {new Date(snippet.createdAt).toLocaleDateString()}</span>
              </span>
            </div>
          </header>

          <p className="details-desc-box">
            {snippet.description || 'No description was provided for this snippet.'}
          </p>

          <div className="code-viewer-container">
            <div className="code-viewer-header">
              <span className="code-viewer-lang">{snippet.language}</span>
              <button onClick={handleCopyCode} className="code-viewer-copy-btn">
                {copied ? (
                  <>
                    <Check size={14} className="text-success" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="code-viewer-pre">
              <code>{snippet.code}</code>
            </pre>
          </div>

          {snippet.tags && snippet.tags.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', color: 'var(--color-text-muted)' }}>
                <Tag size={14} />
                <span>Tags:</span>
              </span>
              {snippet.tags.map((tag, idx) => (
                <span key={idx} className="tag-badge">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Creator Column */}
        <div className="details-sidebar">
          <div className="glass-card author-profile-card">
            <div className="author-avatar-large">
              {getAuthorInitials(snippet.user?.name)}
            </div>
            <h3 className="author-name">{snippet.user?.name || 'Developer'}</h3>
            <p className="author-bio">
              {snippet.user?.bio || 'Full stack developer. Sharing code solutions.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnippetDetails;
