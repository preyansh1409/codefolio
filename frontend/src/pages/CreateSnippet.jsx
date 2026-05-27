import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Code, Globe, Lock, ArrowLeft, Terminal, AlertTriangle, Check } from 'lucide-react';
import './CreateSnippet.css';

const CreateSnippet = () => {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [tags, setTags] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState('');
  const isEditMode = !!id;

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchSnippet = async () => {
      if (!isEditMode || !token) return;
      setFetchLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_URL}/snippets/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();

        if (data.success) {
          const { snippet } = data;
          setTitle(snippet.title);
          setDescription(snippet.description || '');
          setCode(snippet.code);
          setLanguage(snippet.language);
          setTags(snippet.tags ? snippet.tags.join(', ') : '');
          setIsPublic(snippet.isPublic);
        } else {
          setError(data.message || 'Failed to fetch snippet details');
        }
      } catch (err) {
        setError('Network error loading snippet details');
      } finally {
        setFetchLoading(false);
      }
    };

    fetchSnippet();
  }, [id, isEditMode, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !code || !language) {
      setError('Title, code content, and language are required fields');
      return;
    }

    setLoading(true);

    // Process tags: string split by commas, trim spaces, remove empty tags
    const tagsArray = tags
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t !== '');

    const snippetPayload = {
      title,
      description,
      code,
      language,
      tags: tagsArray,
      isPublic
    };

    try {
      const url = isEditMode ? `${API_URL}/snippets/${id}` : `${API_URL}/snippets`;
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(snippetPayload)
      });
      const data = await response.json();

      if (data.success) {
        navigate('/dashboard');
      } else {
        setError(data.message || 'Failed to save snippet');
      }
    } catch (err) {
      setError('Network error saving snippet, please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container editor-page">
      <Link to="/dashboard" className="btn btn-secondary" style={{ display: 'inline-flex', marginBottom: '24px', padding: '8px 16px', fontSize: '13px' }}>
        <ArrowLeft size={14} />
        <span>Back to Dashboard</span>
      </Link>

      <div className="glass-card editor-card">
        <div className="editor-header">
          <h2 className="editor-title">
            <Code size={26} />
            <span>{isEditMode ? 'Modify Code Snippet' : 'Compose New Snippet'}</span>
          </h2>
        </div>

        {error && (
          <div className="auth-error" style={{ marginBottom: '24px' }}>
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="editor-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Snippet Title</label>
              <input
                id="title"
                type="text"
                className="form-input"
                placeholder="e.g. JWT Token Verifier Middleware"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="language">Programming Language</label>
              <select
                id="language"
                className="form-input"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                required
                style={{ background: 'var(--bg-input)' }}
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="cpp">C++</option>
                <option value="go">Go</option>
                <option value="typescript">TypeScript</option>
                <option value="sql">SQL</option>
                <option value="rust">Rust</option>
                <option value="shell">Shell / Bash</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Short Description</label>
            <textarea
              id="description"
              className="form-input"
              style={{ minHeight: '80px', resize: 'vertical' }}
              placeholder="Provide context, installation requirements, or guidelines..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group code-editor-wrapper">
            <label className="form-label" htmlFor="code">Source Code Content</label>
            <textarea
              id="code"
              className="form-input code-textarea"
              placeholder={`// Write or paste your code snippet here...\n\nfunction example() {\n  console.log("Hello, developer!");\n}`}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tags">Tags (comma-separated)</label>
            <input
              id="tags"
              type="text"
              className="form-input"
              placeholder="e.g. express, auth, security, custom-hook"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Snippet Visibility</label>
            <div className="visibility-options">
              <div
                className={`visibility-card ${isPublic ? 'selected' : ''}`}
                onClick={() => setIsPublic(true)}
              >
                <Globe size={20} className={isPublic ? 'text-primary' : ''} />
                <div className="visibility-details">
                  <h5>Public Snippet</h5>
                  <p>Visible to everyone in the Explore registry feed.</p>
                </div>
              </div>

              <div
                className={`visibility-card ${!isPublic ? 'selected' : ''}`}
                onClick={() => setIsPublic(false)}
              >
                <Lock size={20} className={!isPublic ? 'text-warning' : ''} />
                <div className="visibility-details">
                  <h5>Private Snippet</h5>
                  <p>Locked. Securely visible only inside your dashboard.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="editor-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/dashboard')}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving Snip...' : isEditMode ? 'Update Snippet' : 'Publish Snippet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSnippet;
