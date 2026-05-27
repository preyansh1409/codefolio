import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Globe, 
  FolderGit2, 
  X, 
  Upload, 
  CheckCircle, 
  AlertTriangle,
  Save
} from 'lucide-react';
import Github from '../components/icons/Github';
import './ProjectsCMS.css';

const ProjectCardImageSlider = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="project-slider-container" style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      borderRadius: '8px 8px 0 0'
    }}>
      <img 
        src={images[currentIndex]} 
        alt={`${title} screenshot ${currentIndex + 1}`} 
        className="project-cms-image"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'all 0.3s ease'
        }} 
      />
      
      {images.length > 1 && (
        <>
          <button 
            type="button"
            onClick={handlePrev}
            style={{
              position: 'absolute',
              left: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(0, 0, 0, 0.6)',
              border: 'none',
              color: 'white',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 'bold',
              zIndex: 2,
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
          >
            ‹
          </button>
          <button 
            type="button"
            onClick={handleNext}
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(0, 0, 0, 0.6)',
              border: 'none',
              color: 'white',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 'bold',
              zIndex: 2,
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
          >
            ›
          </button>
          
          <div style={{
            position: 'absolute',
            bottom: '8px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '4px',
            zIndex: 2
          }}>
            {images.map((_, idx) => (
              <span 
                key={idx} 
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: idx === currentIndex ? '#fff' : 'rgba(255, 255, 255, 0.5)',
                  transition: 'background 0.2s'
                }} 
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectsCMS = () => {
  const { token } = useAuth();
  const API_URL = 'http://localhost:5000/api/projects';

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techStackInput, setTechStackInput] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [images, setImages] = useState([]);

  // HTML5 Drag & Drop Reordering refs & controllers
  const dragItem = useRef();
  const dragOverItem = useRef();

  const handleDragStart = (e, position) => {
    dragItem.current = position;
  };

  const handleDragEnter = (e, position) => {
    dragOverItem.current = position;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragEnd = async () => {
    const copyListItems = [...projects];
    const dragItemContent = copyListItems[dragItem.current];
    copyListItems.splice(dragItem.current, 1);
    copyListItems.splice(dragOverItem.current, 0, dragItemContent);
    
    dragItem.current = null;
    dragOverItem.current = null;
    setProjects(copyListItems);

    try {
      const orderedIds = copyListItems.map(p => p._id);
      await fetch(`${API_URL}/reorder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ orderedIds })
      });
    } catch (err) {
      console.error('Error saving reordered projects:', err);
    }
  };

  // Alerts & UI States
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Fetch all user projects from MongoDB on load
  const fetchProjects = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setProjects(data.projects);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to fetch existing projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchOnLoad = async () => {
      if (!token) return;
      setLoading(true);
      try {
        const response = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success) {
          setProjects(data.projects);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError('Failed to fetch existing projects');
      } finally {
        setLoading(false);
      }
    };
    fetchOnLoad();
  }, [token, API_URL]);

  // Handle Drag & Drop Screenshot upload
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processImageFiles = async (files) => {
    if (!files || files.length === 0) return;
    
    const validFiles = Array.from(files).filter(file => {
      if (!file.type.startsWith('image/')) {
        setError('Please select valid image files only');
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Each file size must be under 5MB');
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    setUploadingImage(true);
    setError('');

    try {
      const uploadPromises = validFiles.map(file => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onloadend = async () => {
            try {
              const response = await fetch('http://localhost:5000/api/auth/upload', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ image: reader.result })
              });
              const data = await response.json();
              if (data.success) {
                resolve(data.url);
              } else {
                resolve(reader.result);
              }
            } catch (err) {
              console.error(err);
              resolve(reader.result);
            }
          };
          reader.onerror = reject;
        });
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      setImages(prev => [...prev, ...uploadedUrls]);
      setSuccess('Screenshots uploaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error uploading screenshots:', err);
      setError('Failed to upload some screenshots');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processImageFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processImageFiles(e.target.files);
    }
  };

  const handleOpenAdd = () => {
    setIsEditing(false);
    setEditingId(null);
    setTitle('');
    setDescription('');
    setTechStackInput('');
    setGithubUrl('');
    setLiveUrl('');
    setImages([]);
    setError('');
    setSuccess('');
    setEditorOpen(true);
  };

  const handleOpenEdit = (proj) => {
    setIsEditing(true);
    setEditingId(proj._id);
    setTitle(proj.title || '');
    setDescription(proj.description || '');
    setTechStackInput(proj.techStack ? proj.techStack.join(', ') : '');
    setGithubUrl(proj.githubUrl || '');
    setLiveUrl(proj.liveUrl || '');
    setImages(proj.images || (proj.image ? [proj.image] : []));
    setError('');
    setSuccess('');
    setEditorOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setSaving(true);

    if (!title.trim() || !description.trim()) {
      setError('Title and Description are required');
      setSaving(false);
      return;
    }

    // Split comma separated tech strings into clean list array
    const techArray = techStackInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t !== '');

    const projectPayload = {
      title,
      description,
      techStack: techArray,
      githubUrl,
      liveUrl,
      image: images[0] || '',
      images
    };

    try {
      const url = isEditing ? `${API_URL}/${editingId}` : API_URL;
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(projectPayload)
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(isEditing ? 'Project updated successfully!' : 'New Project added successfully!');
        setEditorOpen(false);
        fetchProjects();
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError(data.message || 'Operation failed');
      }
    } catch (err) {
      console.error('Error saving project:', err);
      setError('Server network error, please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();

      if (data.success) {
        setSuccess('Project removed successfully!');
        fetchProjects();
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError(data.message || 'Delete operation failed');
      }
    } catch (err) {
      console.error('Error deleting project:', err);
      setError('Server error during deletion');
    }
  };

  return (
    <div className="projects-cms-page">
      <header className="projects-cms-header">
        <div>
          <h1 className="projects-cms-title">Projects CRUD Manager</h1>
          <p className="projects-cms-subtitle">Create, read, update, and delete engineering showcases linked to your profile.</p>
        </div>
        {!editorOpen && (
          <button onClick={handleOpenAdd} className="btn-add-project">
            <Plus size={16} />
            <span>Add Showcase Project</span>
          </button>
        )}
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

      {/* EXPANDABLE EDITOR FORM BLOCK */}
      {editorOpen && (
        <form onSubmit={handleSubmit} className="projects-cms-editor">
          <div className="projects-cms-editor-header">
            <h3 className="projects-cms-editor-title">
              {isEditing ? 'Edit Project Details' : 'Configure New Project'}
            </h3>
            <button type="button" onClick={() => setEditorOpen(false)} className="btn-close-editor">
              <X size={20} />
            </button>
          </div>

          {/* SCREENSHOT FILE UPLOAD */}
          <div className="upload-zone-wrapper">
            <label className="form-label">Project Screenshot Images</label>
            
            {images.length > 0 && (
              <div className="screenshots-thumbnail-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                gap: '12px',
                marginBottom: '16px'
              }}>
                {images.map((imgUrl, idx) => (
                  <div key={idx} className="screenshot-thumbnail-container" style={{
                    position: 'relative',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.1)',
                    aspectRatio: '16/10',
                    background: 'rgba(255,255,255,0.02)'
                  }}>
                    <img src={imgUrl} alt={`Screenshot ${idx+1}`} style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }} />
                    <button 
                      type="button" 
                      onClick={() => setImages(prev => prev.filter((_, i) => i !== idx))} 
                      className="btn-remove-preview"
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        background: 'rgba(239, 68, 68, 0.85)',
                        border: 'none',
                        color: 'white',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                        zIndex: 3
                      }}
                    >
                      <X size={12} />
                    </button>
                    {idx === 0 && (
                      <div style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '0',
                        right: '0',
                        background: 'rgba(59, 130, 246, 0.85)',
                        color: 'white',
                        fontSize: '9px',
                        textAlign: 'center',
                        padding: '2px 0',
                        fontWeight: 'bold',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        zIndex: 2
                      }}>
                        Cover Image
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div 
              className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => document.getElementById('screenshot-file').click()}
            >
              <input 
                id="screenshot-file"
                type="file"
                className="hidden-file-input"
                style={{ display: 'none' }}
                accept="image/*"
                multiple
                onChange={handleFileChange}
              />
              <Upload size={32} className="upload-zone-icon" style={{ opacity: uploadingImage ? 0.5 : 1 }} />
              <span className="upload-zone-text">
                {uploadingImage ? 'Uploading screenshots securely...' : 'Drag and drop screenshots here'}
              </span>
              <span className="upload-zone-hint">
                {uploadingImage ? 'Please wait, sync in progress' : 'Or click to browse storage (under 5MB each, multiple allowed)'}
              </span>
            </div>
          </div>

          {/* FORM GRID */}
          <div className="profile-cms-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="proj-title">Project Title</label>
              <input 
                id="proj-title"
                type="text"
                className="profile-cms-input"
                style={{ paddingLeft: '16px' }}
                placeholder="e.g. PayFlow India Dashboard"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="proj-tech">Tech Stack Tags (comma-separated)</label>
              <input 
                id="proj-tech"
                type="text"
                className="profile-cms-input"
                style={{ paddingLeft: '16px' }}
                placeholder="React, Node.js, Express, MongoDB"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
              />
            </div>
          </div>

          <div className="profile-cms-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="proj-git">GitHub Repository Link</label>
              <div className="profile-cms-input-group">
                <Github size={18} className="profile-cms-input-icon" />
                <input 
                  id="proj-git"
                  type="text"
                  className="profile-cms-input"
                  placeholder="https://github.com/user/repo"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="proj-live">Live Preview URL</label>
              <div className="profile-cms-input-group">
                <Globe size={18} className="profile-cms-input-icon" />
                <input 
                  id="proj-live"
                  type="text"
                  className="profile-cms-input"
                  placeholder="https://myproject.com"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '32px' }}>
            <label className="form-label" htmlFor="proj-desc">Project Description</label>
            <textarea 
              id="proj-desc"
              className="profile-cms-input profile-cms-textarea"
              placeholder="Describe what the application solves, the database pipelines built, and specific library highlights..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="profile-cms-save-btn"
            disabled={saving}
          >
            <Save size={18} />
            <span>{saving ? 'Syncing...' : isEditing ? 'Save Changes' : 'Create Project'}</span>
          </button>
        </form>
      )}

      {/* LOADER */}
      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          {/* DRAG AND DROP INSTRUCTIONS HINT */}
          {projects.length > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontSize: '13px', color: '#94a3b8', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '10px 16px', borderRadius: '12px' }}>
              <span>💡 <strong>Tip:</strong> Drag and drop any card below to rearrange their ordering hierarchy instantly.</span>
            </div>
          )}

          {/* PROJECTS LIST FEED */}
          <div className="projects-cms-grid">
          {projects.length > 0 ? (
            projects.map((proj, index) => (
              <div 
                key={proj._id} 
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnter={(e) => handleDragEnter(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                className="project-cms-card"
                style={{ cursor: 'grab' }}
              >
                <div className="project-cms-image-frame">
                  {proj.images && proj.images.length > 0 ? (
                    <ProjectCardImageSlider images={proj.images} title={proj.title} />
                  ) : proj.image ? (
                    <img src={proj.image} alt={proj.title} className="project-cms-image" />
                  ) : (
                    <div className="project-cms-placeholder">
                      <FolderGit2 size={36} />
                      <span style={{ fontSize: '12px' }}>No Screenshot Uploaded</span>
                    </div>
                  )}
                </div>

                <div className="project-cms-body">
                  <h3 className="project-cms-card-title">{proj.title}</h3>
                  <p className="project-cms-card-desc">{proj.description}</p>
                  
                  {proj.techStack && proj.techStack.length > 0 && (
                    <div className="project-cms-tags">
                      {proj.techStack.map((tech, i) => (
                        <span key={i} className="project-cms-tag">{tech}</span>
                      ))}
                    </div>
                  )}

                  <div className="project-cms-footer">
                    <div className="project-cms-links">
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="project-cms-link">
                          <Github size={14} />
                          <span>Code</span>
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="project-cms-link">
                          <Globe size={14} />
                          <span>Live</span>
                        </a>
                      )}
                    </div>

                    <div className="project-cms-actions">
                      <button 
                        onClick={() => handleOpenEdit(proj)}
                        className="btn-cms-action edit"
                        title="Edit Project"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(proj._id)}
                        className="btn-cms-action delete"
                        title="Delete Project"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="projects-cms-empty" style={{
              gridColumn: '1 / -1',
              padding: '60px 20px',
              textAlign: 'center',
              background: 'rgba(255, 255, 255, 0.02)',
              borderRadius: '12px',
              border: '1px dashed rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text)',
            }}>
              <FolderGit2 size={48} style={{ opacity: 0.5, marginBottom: '20px', color: '#3b82f6' }} />
              <h3 style={{ fontSize: '18px', fontWeight: 600 }}>No projects added yet</h3>
              <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--color-text-muted)', maxWidth: '400px', lineHeight: 1.5 }}>
                Catalog and document your premium software works here. Click "Add Project" below to configure your first portfolio showcase item.
              </p>
              <button 
                onClick={handleOpenAdd} 
                className="btn btn-primary" 
                style={{ 
                  marginTop: '24px', 
                  padding: '10px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 600,
                  fontSize: '13px',
                }}
              >
                <Plus size={16} />
                <span>Add Project</span>
              </button>
            </div>
          )}
        </div>
      </>
    )}
    </div>
  );
};

export default ProjectsCMS;
