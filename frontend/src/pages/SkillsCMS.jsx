import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  X, 
  Edit2, 
  Trash2, 
  CloudLightning, 
  CheckCircle, 
  AlertTriangle 
} from 'lucide-react';
import './SkillsCMS.css';

const SkillsCMS = () => {
  const { user, updateProfile } = useAuth();
  
  const isCorporate = user?.selectedTemplate?.startsWith('corporate');

  const corporateCategoryNames = {
    frontend: 'Indirect Taxation',
    backend: 'Direct Taxation',
    database: 'Audit & Assurance',
    devops: 'Financial Advisory',
    mobile: 'Corporate Laws & FEMA',
    security: 'Internal Control Audit',
    ai: 'Risk & Strategy Advisory'
  };

  // Dynamic Skills State (categoryKey -> array of skills)
  const [skills, setSkills] = useState({});

  // Inputs Form States
  const [newCategoryName, setNewCategoryName] = useState('');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' or 'edit'
  const [modalCategoryName, setModalCategoryName] = useState('');
  const [modalSkillsList, setModalSkillsList] = useState([]);
  const [newSkillInput, setNewSkillInput] = useState('');

  // Dynamic UI alerts
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [syncing, setSyncing] = useState(false);

  // Fetch/populate existing skills arrays from context on load
  useEffect(() => {
    if (user && user.skills) {
      const sanitized = {};
      const legacyKeys = ['frontend', 'backend', 'database', 'devops', 'mobile', 'security', 'ai'];
      Object.keys(user.skills).forEach((key) => {
        if (Array.isArray(user.skills[key])) {
          // Hide legacy keys if they are empty, but always show custom user-created keys
          if (!legacyKeys.includes(key) || user.skills[key].length > 0) {
            sanitized[key] = user.skills[key];
          }
        }
      });
      setSkills(sanitized);
    }
  }, [user]);

  // Trigger synchronization update to MongoDB
  const syncSkillsWithDatabase = async (updatedSkills) => {
    setSyncing(true);
    setSuccess('');
    setError('');

    const result = await updateProfile({ skills: updatedSkills });
    setSyncing(true); // Keep sync animation visible for a short duration for premium feel
    setTimeout(() => setSyncing(false), 800);

    if (result.success) {
      setSuccess(isCorporate ? 'Services updated and synced successfully!' : 'Skills updated and synced successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(result.message || (isCorporate ? 'Failed to sync services with MongoDB' : 'Failed to sync skills with MongoDB'));
    }
  };

  // Trigger Modal to Create a Custom Category
  const handleOpenCreateModal = (e) => {
    e.preventDefault();
    const name = newCategoryName.trim();
    if (!name) return;

    // Check for duplicates
    const matchedKey = Object.keys(skills).find(
      (k) => k.toLowerCase() === name.toLowerCase()
    );

    if (matchedKey) {
      setError(isCorporate ? `Service category "${name}" already exists!` : `Skill category "${name}" already exists!`);
      return;
    }

    setModalMode('create');
    setModalCategoryName(name);
    setModalSkillsList([]);
    setNewSkillInput('');
    setIsModalOpen(true);
    setError('');
  };

  // Trigger Modal to Edit an Existing Category Card
  const handleOpenEditModal = (categoryKey) => {
    setModalMode('edit');
    setModalCategoryName(categoryKey);
    setModalSkillsList(skills[categoryKey] || []);
    setNewSkillInput('');
    setIsModalOpen(true);
    setError('');
  };

  // Add individual skill inside the Modal
  const handleModalAddSkill = (e) => {
    e.preventDefault();
    const val = newSkillInput.trim();
    if (!val) return;

    if (modalSkillsList.some((s) => s.toLowerCase() === val.toLowerCase())) {
      setError(`"${val}" is already added inside the modal!`);
      return;
    }

    setModalSkillsList([...modalSkillsList, val]);
    setNewSkillInput('');
    setError('');
  };

  // Remove individual skill inside the Modal
  const handleModalRemoveSkill = (skillToRemove) => {
    setModalSkillsList(modalSkillsList.filter((s) => s !== skillToRemove));
  };

  // Finalize & Save skills inside the Modal
  const handleModalSave = async () => {
    if (!modalCategoryName.trim()) return;

    const updatedSkills = {
      ...skills,
      [modalCategoryName.trim()]: modalSkillsList
    };

    setSkills(updatedSkills);
    setIsModalOpen(false);
    setModalCategoryName('');
    setModalSkillsList([]);
    setNewCategoryName('');
    await syncSkillsWithDatabase(updatedSkills);
  };

  // Delete an entire category heading
  const handleRemoveCategory = async (categoryKey) => {
    if (
      !window.confirm(
        isCorporate 
          ? `Are you sure you want to delete the service category "${categoryKey}" and all of its offerings?`
          : `Are you sure you want to delete the skill category "${categoryKey}" and all of its skills?`
      )
    )
      return;

    const updatedSkills = { ...skills };
    delete updatedSkills[categoryKey];

    setSkills(updatedSkills);
    await syncSkillsWithDatabase(updatedSkills);
  };

  return (
    <div className="skills-cms-page">
      {/* SCOPED COMPONENT ANIMATION AND STYLE INJECTIONS */}
      <style>{`
        .skills-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(8, 12, 24, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: skillsFadeIn 0.25s ease-out;
        }

        .skills-modal-box {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 32px;
          width: 90%;
          max-width: 520px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          animation: skillsScaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .skills-modal-title {
          font-size: 20px;
          font-weight: 800;
          color: #f8fafc;
          margin: 0 0 8px 0;
          letter-spacing: -0.01em;
        }

        .skills-modal-subtitle {
          font-size: 13px;
          color: #94a3b8;
          margin: 0 0 24px 0;
          line-height: 1.5;
        }

        .skills-modal-field {
          margin-bottom: 20px;
        }

        .skills-modal-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: #64748b;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }

        .skills-modal-tags-container {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 16px;
          border-radius: 12px;
          min-height: 80px;
          align-content: flex-start;
          margin-bottom: 20px;
        }

        .skills-modal-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.2);
          color: #93c5fd;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 600;
        }

        .skills-modal-tag-remove {
          background: none;
          border: none;
          color: #60a5fa;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.15s;
        }

        .skills-modal-tag-remove:hover {
          color: #f87171;
        }

        .skills-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 20px;
        }

        .skills-cms-card-actions {
          display: flex;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          gap: 12px;
        }

        .btn-card-action {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          color: #94a3b8;
        }

        .btn-card-action.edit:hover {
          background: rgba(59, 130, 246, 0.08);
          border-color: rgba(59, 130, 246, 0.25);
          color: #93c5fd;
        }

        .btn-card-action.delete:hover {
          background: rgba(239, 68, 68, 0.08);
          border-color: rgba(239, 68, 68, 0.25);
          color: #f87171;
        }

        @keyframes skillsFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes skillsScaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <header className="skills-cms-header">
        <div>
          <h1 className="skills-cms-title">
            {isCorporate ? 'Services & Practice Areas' : 'Professional Skills CMS'}
          </h1>
          <p className="skills-cms-subtitle">
            {isCorporate 
              ? 'Structure the professional services you provide, define custom service and practice area categories, and specify detailed service offerings in real-time.' 
              : 'Structure your skill sets, define custom expertise categories, and add technical stack keywords in real-time.'
            }
          </p>
        </div>
      </header>

      {success && (
        <div className="profile-cms-alert-success" style={{ maxWidth: '480px', margin: '0 auto 30px auto' }}>
          <CheckCircle size={18} />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="profile-cms-alert-error" style={{ maxWidth: '480px', margin: '0 auto 30px auto' }}>
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Dynamic Skill Category Adder Panel */}
      <div className="glass-card" style={{ 
        padding: '24px', 
        borderRadius: '16px', 
        border: '1px solid rgba(255, 255, 255, 0.06)',
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)',
        marginBottom: '32px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '20px'
      }}>
        <div style={{ flexGrow: 1, minWidth: '240px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>{isCorporate ? '💼 Add Custom Service / Practice Area Category' : '🛠️ Add Custom Skill Category Heading'}</span>
          </h3>
          <p style={{ fontSize: '12px', color: '#94a3b8', margin: '4px 0 0 0', lineHeight: 1.4 }}>
            {isCorporate 
              ? 'Enter a category heading (e.g. Statutory Audit, Direct Taxation, Web Development) to open the services editor and create your custom card!'
              : 'Enter a category heading (e.g. Frontend Architecture, Database Management) to open the skills editor and create your custom card!'
            }
          </p>
        </div>

        <form onSubmit={handleOpenCreateModal} style={{ display: 'flex', gap: '10px', width: '100%', maxWidth: '420px', flexShrink: 0 }}>
          <input
            type="text"
            className="skills-cms-input"
            placeholder={isCorporate ? "e.g. Direct Taxation or Web Design" : "e.g. React Development or DevOps"}
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            required
            style={{ padding: '12px 16px', borderRadius: '10px' }}
          />
          <button
            type="submit"
            className="btn-inject-skill"
            style={{ padding: '12px 18px', gap: '6px', fontSize: '13px', fontWeight: 600 }}
            title={isCorporate ? "Create Custom Service Card" : "Create Custom Skill Card"}
          >
            <Plus size={16} />
            <span>{isCorporate ? 'Add Service Category' : 'Add Skill Category'}</span>
          </button>
        </form>
      </div>

      {/* SKILLS CARDS GRID */}
      <div className="skills-cms-grid">
        {Object.keys(skills).length > 0 ? (
          Object.keys(skills).map((catKey, idx) => {
            const pillList = skills[catKey] || [];
            
            // Loop through beautiful theme color classes dynamically
            const colorClasses = ['frontend', 'backend', 'database', 'devops'];
            const colorClass = colorClasses[idx % colorClasses.length];

            return (
              <div key={catKey} className={`skills-cms-category-card ${colorClass}`} style={{ minHeight: '220px' }}>
                <div className="skills-cms-category-header">
                  <span className="skills-cms-category-title" style={{ wordBreak: 'break-word', maxWidth: '85%' }}>
                    <span>{isCorporate ? (corporateCategoryNames[catKey] || catKey) : catKey}</span>
                  </span>
                  <span className="skills-cms-count-badge">
                    {pillList.length}
                  </span>
                </div>

                {/* PILLS LIST FEED */}
                <div className="skills-cms-pills-list" style={{ marginBottom: '16px' }}>
                  {pillList.length > 0 ? (
                    pillList.map((skill, index) => (
                      <span key={index} className="skills-cms-pill">
                        <span>{skill}</span>
                      </span>
                    ))
                  ) : (
                    <span className="skills-cms-empty-text" style={{ margin: '16px auto' }}>
                      {isCorporate ? 'No services added yet' : 'No skills added yet'}
                    </span>
                  )}
                </div>

                {/* DYNAMIC CARD FOOTER ACTIONS */}
                <div className="skills-cms-card-actions">
                  <button 
                    type="button" 
                    className="btn-card-action edit"
                    onClick={() => handleOpenEditModal(catKey)}
                    title={isCorporate ? `Edit ${corporateCategoryNames[catKey] || catKey} Services` : `Edit ${catKey} Skills`}
                  >
                    <Edit2 size={12} />
                    <span>Edit</span>
                  </button>
                  <button 
                    type="button" 
                    className="btn-card-action delete"
                    onClick={() => handleRemoveCategory(catKey)}
                    title={isCorporate ? `Delete ${corporateCategoryNames[catKey] || catKey} Service Category` : `Delete ${catKey} Skill Category`}
                  >
                    <Trash2 size={12} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="glass-card" style={{ 
            gridColumn: '1 / -1', 
            padding: '48px', 
            textAlign: 'center', 
            borderStyle: 'dashed', 
            borderColor: 'rgba(255, 255, 255, 0.12)',
            background: 'rgba(30, 41, 59, 0.25)',
            borderRadius: '20px'
          }}>
            <p style={{ color: '#94a3b8', margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>
              {isCorporate ? 'You have not created any service category cards yet.' : 'You have not created any skill category cards yet.'}
            </p>
            <p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>
              {isCorporate 
                ? 'Create your first card using the heading generator above to map the professional services you provide to your clients!' 
                : 'Create your first card using the heading generator above to map your professional expert skills!'}
            </p>
          </div>
        )}
      </div>

      {/* SYNC INDICATOR BADGE */}
      {syncing && (
        <div className="skills-cms-sync-indicator">
          <CloudLightning size={16} className="spinner" style={{ animation: 'spin 1.5s linear infinite' }} />
          <span>{isCorporate ? 'Syncing real-time service updates...' : 'Syncing real-time skill updates...'}</span>
        </div>
      )}

      {/* PREMIUM MODAL WIZARD OVERLAY */}
      {isModalOpen && (
        <div className="skills-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="skills-modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 className="skills-modal-title">
                  {modalMode === 'create' 
                    ? (isCorporate ? 'Create Service Category' : 'Create Skill Category') 
                    : (isCorporate ? 'Edit Service Category' : 'Edit Skill Category')}
                </h3>
                <p className="skills-modal-subtitle">
                  {modalMode === 'create' 
                    ? (isCorporate ? `Specify the service offerings you provide under the category "${corporateCategoryNames[modalCategoryName] || modalCategoryName}".` : `Specify the professional expert skills you possess in the category "${modalCategoryName}".`)
                    : (isCorporate ? `Modify or update the service offerings under the category "${corporateCategoryNames[modalCategoryName] || modalCategoryName}".` : `Modify or update the professional expert skills for the category "${modalCategoryName}".`)
                  }
                </p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: 4 }}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
 
            {/* INTERACTIVE SKILL PILLS BOX */}
            <div className="skills-modal-field">
              <span className="skills-modal-label">
                {isCorporate ? `Service items added under "${corporateCategoryNames[modalCategoryName] || modalCategoryName}"` : `Skills added under "${modalCategoryName}"`}
              </span>
              <div className="skills-modal-tags-container">
                {modalSkillsList.length > 0 ? (
                  modalSkillsList.map((skill, index) => (
                    <span key={index} className="skills-modal-tag">
                      <span>{skill}</span>
                      <button 
                        type="button" 
                        onClick={() => handleModalRemoveSkill(skill)}
                        className="skills-modal-tag-remove"
                        title={`Remove ${skill}`}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))
                ) : (
                  <span style={{ fontSize: '12px', color: '#475569', fontStyle: 'italic', margin: 'auto' }}>
                    {isCorporate ? 'Type a service item below and click "+" to add it here' : 'Type a skill below and click "+" to add it here'}
                  </span>
                )}
              </div>
            </div>

            {/* INJECT NEW PILL FORM */}
            <div className="skills-modal-field">
              <span className="skills-modal-label">
                {isCorporate ? 'Add Service Item / Offering' : 'Add a Skill'}
              </span>
              <form onSubmit={handleModalAddSkill} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  className="skills-cms-input"
                  placeholder={isCorporate ? "e.g. GST returns filing, ITR Filing, React" : "e.g. React.js, GraphQL, Docker"}
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  required
                  autoFocus
                />
                <button
                  type="submit"
                  className="btn-inject-skill"
                  title={isCorporate ? "Add Service Item to List" : "Add Skill to List"}
                >
                  <Plus size={16} />
                </button>
              </form>
            </div>

            {/* SAVE FOOTER */}
            <div className="skills-modal-footer">
              <button 
                type="button"
                className="btn-card-action"
                onClick={() => setIsModalOpen(false)}
                style={{ flex: 'none', width: '90px' }}
              >
                Cancel
              </button>
              <button 
                type="button"
                className="btn-inject-skill"
                onClick={handleModalSave}
                style={{ flex: 1, padding: '10px 20px', borderRadius: '10px', fontSize: '13px', fontWeight: 600 }}
              >
                {isCorporate ? 'Save Service Category' : 'Save Skill Category'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsCMS;
