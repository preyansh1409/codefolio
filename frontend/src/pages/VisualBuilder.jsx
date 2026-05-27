import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Edit, 
  Globe, 
  FolderGit2, 
  X, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Save, 
  User, 
  Image, 
  MapPin, 
  Sliders, 
  Code, 
  Eye, 
  Check, 
  Layout, 
  BookOpen, 
  Briefcase,
  Camera,
  Mail,
  Terminal,
  Lock
} from 'lucide-react';
import Github from '../components/icons/Github';
import './VisualBuilder.css';

const VisualBuilder = () => {
  const { user, token, updateProfile, subscribePremium } = useAuth();
  const navigate = useNavigate();

  // API configurations
  const PROJECTS_API = 'http://localhost:5000/api/projects';
  const PROFILE_API = 'http://localhost:5000/api/auth/profile';

  // Global status hook states
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Unified visual editing states
  const [selectedTemplate, setSelectedTemplate] = useState('minimal');
  const [activeCategory, setActiveCategory] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Premium Billing Lock States & Constants
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [selectedLockedTheme, setSelectedLockedTheme] = useState('');
  const [premiumSuccess, setPremiumSuccess] = useState(false);
  const [premiumLoading, setPremiumLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' or 'card'

  const lockedTemplates = [
    'minimal-linear', 'minimal-notion', 'minimal-monochrome',
    'cyberpunk-matrix', 'cyberpunk-red-hacker', 'cyberpunk-digital-grid',
    'corporate-saas-founder', 'corporate-enterprise', 'corporate-linkedin'
  ];

  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryVal, setNewCategoryVal] = useState('');
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  
  // Custom skills mixed Mongoose object
  const [skills, setSkills] = useState({});

  // Dynamic projects list
  const [projects, setProjects] = useState([]);

  // Localized interactive click states
  const [editingField, setEditingField] = useState(null); // 'name' | 'tagline' | 'bio' | 'location' | 'email' | 'skills' | 'project'
  const [editingTimeline, setEditingTimeline] = useState(null); // { index, field } ('year' | 'role' | 'company' | 'desc')
  const [editingValue, setEditingValue] = useState(null); // { index, field } ('icon' | 'title' | 'desc')
  
  const [editingCyberTimeline, setEditingCyberTimeline] = useState(null); // { index, field } ('year' | 'role' | 'company')
  const [editingCyberBullet, setEditingCyberBullet] = useState(null); // { expIdx, bulletIdx }
  const [editingCyberContact, setEditingCyberContact] = useState(null); // 'email' | 'linkedin' | 'github' | 'huggingface' | 'status'
  
  const [editingCorporateEngagement, setEditingCorporateEngagement] = useState(null); // { index, field } ('num' | 'title' | 'type' | 'year')
  const [editingCorporateVertical, setEditingCorporateVertical] = useState(null); // { index, field } ('name' | 'subtext')
  const [editingCorporateContactCard, setEditingCorporateContactCard] = useState(null); // 'phone' | 'email' | 'office' | 'hours'
  const [editingProject, setEditingProject] = useState(null); // project object being visually edited in popup
  const [projectEditorOpen, setProjectEditorOpen] = useState(false);

  // Project form states
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projTech, setProjTech] = useState('');
  const [projGit, setProjGit] = useState('');
  const [projLive, setProjLive] = useState('');
  const [projImg, setProjImg] = useState('');
  const [projectSaving, setProjectSaving] = useState(false);

  // Hidden image file upload ref
  const fileInputRef = useRef(null);
  const projectImgInputRef = useRef(null);

  // Fetch everything on mount
  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError('');
      try {
        // 1. Fetch profile info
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
          setEmail(user.email || '');
          
          const fetchedSkills = user.skills || {};
          if (!fetchedSkills._experience) {
            fetchedSkills._experience = [
              {
                year: "2024 – Present",
                role: "Senior Full Stack Engineer",
                company: "Zepto (Quick Commerce) · Bangalore",
                desc: "Leading the consumer checkout squad. Shaved 800ms off checkout latency, resulting in a 4.2% uplift in conversions."
              },
              {
                year: "2022 – 2024",
                role: "Full Stack Developer",
                company: "Razorpay · Remote",
                desc: "Built and maintained core payment gateway integrations. Designed the plugin architecture adopted by 3,000+ merchant implementations."
              },
              {
                year: "2021 – 2022",
                role: "Frontend Engineer",
                company: "Freshworks · Chennai",
                desc: "Developed the new CRM dashboard in React with Figma-to-code fidelity. Mentored 3 junior engineers."
              },
              {
                year: "2019 – 2021",
                role: "Junior Developer",
                company: "TCS · Hyderabad",
                desc: "Enterprise BFSI projects. Built REST APIs for a major insurance firm's claims portal handling 50k+ daily requests."
              }
            ];
          }
          if (!fetchedSkills._coreValues) {
            fetchedSkills._coreValues = [
              {
                icon: "🇮🇳",
                title: "Built for Bharat",
                desc: "I optimize for low-bandwidth, regional language, and mobile-first use cases by default."
              },
              {
                icon: "📐",
                title: "Systems thinking",
                desc: "Clean architecture and testability are non-negotiables, even at startup speed."
              },
              {
                icon: "🤝",
                title: "Collaboration first",
                desc: "The best code comes from teams that communicate well. I invest in that."
              }
            ];
          }
          if (!fetchedSkills._cyberExperience) {
            fetchedSkills._cyberExperience = [
              {
                year: "2023 – Present",
                role: "SENIOR AI/ML ENGINEER",
                company: "TATA CONSULTANCY SERVICES · MUMBAI",
                bullets: [
                  "Architected end-to-end ML pipelines processing 500M+ events per day for Tata's retail analytics division",
                  "Reduced model inference latency by 68% via quantisation and TensorRT optimisation",
                  "Led a team of 6 ML engineers; introduced MLOps best practices, cutting deployment time from weeks to hours"
                ]
              },
              {
                year: "2021 – 2023",
                role: "ML ENGINEER",
                company: "ZERODHA TECH · BENGALURU",
                bullets: [
                  "Built real-time fraud detection model with 99.3% precision on 10M daily transactions",
                  "Developed NLP pipeline for automated market commentary generation using GPT-3 fine-tuning",
                  "Deployed models on AWS SageMaker with auto-scaling for peak trading hours"
                ]
              },
              {
                year: "2020 – 2021",
                role: "DATA SCIENTIST",
                company: "FLIPKART INTERNET · BENGALURU",
                bullets: [
                  "Improved product recommendation CTR by 22% using a hybrid collaborative + content-based model",
                  "Created A/B testing infrastructure used across 5 product teams to evaluate ML experiments"
                ]
              }
            ];
          }
          if (!fetchedSkills._cyberContact) {
            fetchedSkills._cyberContact = {
              email: "cyberpunk@codespace.dev",
              linkedin: "in/cyberpunk-ml",
              github: "@cyberpunk-ai",
              huggingface: "cyberpunk",
              status: "BASED IN NEO-TOKYO, GRID SECTION 9 · AVAILABLE GLOBALLY · RESPONSE WITHIN 24HRS"
            };
          }
          if (!fetchedSkills._corporateEngagements) {
            fetchedSkills._corporateEngagements = [
              {
                num: "01",
                title: "Rajkot textile group — statutory audit & transfer pricing documentation",
                type: "AUDIT",
                year: "2025"
              },
              {
                num: "02",
                title: "Ahmedabad NBFC — GST litigation & ITC reversal advisory",
                type: "GST",
                year: "2024"
              },
              {
                num: "03",
                title: "Real estate developer — RERA compliance & project cost audit",
                type: "ADVISORY",
                year: "2023"
              },
              {
                num: "04",
                title: "Family business — HUF restructuring & succession planning",
                type: "TAX",
                year: "2022"
              },
              {
                num: "05",
                title: "Pharma exporter — FEMA advisory & RBI compounding application",
                type: "CORPORATE",
                year: "2021"
              }
            ];
          }
          if (!fetchedSkills._corporateVerticals) {
            fetchedSkills._corporateVerticals = [
              { name: "800+", subtext: "ACTIVE CLIENTS" },
              { name: "25+", subtext: "YEARS PRACTICE" },
              { name: "98%", subtext: "COMPLIANCE RATE" },
              { name: "₹500Cr", subtext: "MANAGED ANNUALLY" }
            ];
          }
          if (!fetchedSkills._corporateContactCards) {
            fetchedSkills._corporateContactCards = {
              phone: "+91 99099 12345 · +91 79 2658 7890",
              email: "patelpreyansh1409@gmail.com",
              office: "304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009",
              hours: "Mon-Sat: 9.30 AM - 7.00 PM"
            };
          }
          setSkills(fetchedSkills);

          // Default to collapsed tabs on fresh load of the Selection Hub
          setActiveCategory('');
        }

        // 2. Fetch projects
        if (token) {
          const response = await fetch(PROJECTS_API, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const data = await response.json();
          if (data.success) {
            setProjects(data.projects);
          }
        }
      } catch (err) {
        console.error('Error loading visual builder database elements:', err);
        setError('Failed to load portfolio workspace details.');
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [user, token]);

  // Handle direct file trigger
  const triggerAvatarUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Upload avatar base64
  const handleAvatarUpload = async (e) => {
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
          setSuccess('Avatar image updated live in preview!');
          setTimeout(() => setSuccess(''), 3000);
        } else {
          setError(data.message || 'Image upload failed.');
        }
      } catch (err) {
        console.error(err);
        setError('Network error uploading avatar.');
      } finally {
        setUploadingImage(false);
      }
    };
  };

  // Upload project image base64
  const handleProjImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      try {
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
          setProjImg(data.url);
        }
      } catch (err) {
        console.error(err);
      }
    };
  };

  // Handle template selection click from controls
  const handleTemplateSelection = (templateKey) => {
    if (lockedTemplates.includes(templateKey) && !user?.isPremium) {
      setSelectedLockedTheme(templateKey);
      setShowPremiumModal(true);
      return;
    }

    setSelectedTemplate(templateKey);
    setIsEditing(true);
    
    // Automatically map active category tab to render correct canvas sheet
    if (templateKey.startsWith('cyberpunk')) {
      setActiveCategory('cyberpunk');
    } else if (templateKey.startsWith('corporate')) {
      setActiveCategory('corporate');
    } else {
      setActiveCategory('minimalist');
    }
    
    setSuccess(`Visual style re-skinned to ${templateKey}!`);
    setTimeout(() => setSuccess(''), 2000);
  };

  // Save changes to Mongoose backend
  const handlePublishPortfolio = async () => {
    setSuccess('');
    setError('');
    setSaving(true);

    if (!name.trim()) {
      setError('Name is required to compile portfolio.');
      setSaving(false);
      return;
    }

    const payload = {
      name,
      bio,
      profileImage,
      resumeUrl,
      tagline,
      location,
      selectedTemplate,
      username,
      email,
      skills,
      isPublished: true
    };

    const result = await updateProfile(payload);
    setSaving(false);

    if (result.success) {
      setSuccess('🚀 Sparkles! Your portfolio is updated in-place and published successfully!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => setSuccess(''), 5000);
    } else {
      setError(result.message || 'Failed to update live portfolio');
    }
  };

  // Skill manipulations
  const handleAddSkillTag = (category) => {
    const newTag = prompt(`Enter a new skill tag for ${category}:`);
    if (!newTag || !newTag.trim()) return;

    const updatedSkills = { ...skills };
    if (!updatedSkills[category]) {
      updatedSkills[category] = [];
    }
    updatedSkills[category] = [...updatedSkills[category], newTag.trim()];
    setSkills(updatedSkills);
    setSuccess('Skill tag added to memory! Remember to click Publish to save changes.');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleRemoveSkillTag = (category, index) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills[category]) return;
    
    updatedSkills[category] = updatedSkills[category].filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  const handleAddNewSkillCategory = () => {
    setAddingCategory(true);
  };

  const submitNewCategory = () => {
    if (!newCategoryVal || !newCategoryVal.trim()) return;
    const categoryName = newCategoryVal.trim();
    const key = categoryName.toLowerCase().replace(/\s+/g, '-');
    const updatedSkills = { ...skills };
    updatedSkills[key] = [];
    setSkills(updatedSkills);
    
    setAddingCategory(false);
    setNewCategoryVal('');
    setSuccess(`Created skill category "${categoryName}"!`);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDeleteSkillCategory = (categoryKey) => {
    if (!window.confirm(`Are you sure you want to delete the "${categoryKey}" skill category and all its tags?`)) return;
    const updatedSkills = { ...skills };
    delete updatedSkills[categoryKey];
    setSkills(updatedSkills);
  };

  const handleUpdateTimeline = (idx, field, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._experience) updatedSkills._experience = [];
    updatedSkills._experience[idx] = {
      ...updatedSkills._experience[idx],
      [field]: value
    };
    setSkills(updatedSkills);
  };

  const handleUpdateValue = (idx, field, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._coreValues) updatedSkills._coreValues = [];
    updatedSkills._coreValues[idx] = {
      ...updatedSkills._coreValues[idx],
      [field]: value
    };
    setSkills(updatedSkills);
  };

  const handleUpdateCyberTimeline = (idx, field, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._cyberExperience) updatedSkills._cyberExperience = [];
    updatedSkills._cyberExperience[idx] = {
      ...updatedSkills._cyberExperience[idx],
      [field]: value
    };
    setSkills(updatedSkills);
  };

  const handleUpdateCyberBullet = (expIdx, bulletIdx, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._cyberExperience) updatedSkills._cyberExperience = [];
    const exp = { ...updatedSkills._cyberExperience[expIdx] };
    if (!exp.bullets) exp.bullets = [];
    exp.bullets[bulletIdx] = value;
    updatedSkills._cyberExperience[expIdx] = exp;
    setSkills(updatedSkills);
  };

  const handleUpdateCyberContact = (field, value) => {
    const updatedSkills = { ...skills };
    updatedSkills._cyberContact = {
      ...updatedSkills._cyberContact,
      [field]: value
    };
    setSkills(updatedSkills);
  };

  const handleUpdateCorporateEngagement = (idx, field, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._corporateEngagements) updatedSkills._corporateEngagements = [];
    updatedSkills._corporateEngagements[idx] = {
      ...updatedSkills._corporateEngagements[idx],
      [field]: value
    };
    setSkills(updatedSkills);
  };

  const handleUpdateCorporateVertical = (idx, field, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._corporateVerticals) updatedSkills._corporateVerticals = [];
    updatedSkills._corporateVerticals[idx] = {
      ...updatedSkills._corporateVerticals[idx],
      [field]: value
    };
    setSkills(updatedSkills);
  };

  const handleUpdateCorporateContactCard = (field, value) => {
    const updatedSkills = { ...skills };
    if (!updatedSkills._corporateContactCards) updatedSkills._corporateContactCards = {};
    updatedSkills._corporateContactCards = {
      ...updatedSkills._corporateContactCards,
      [field]: value
    };
    setSkills(updatedSkills);
  };

  // Projects CRUD operations
  const handleOpenAddProject = () => {
    setEditingProject(null);
    setProjTitle('');
    setProjDesc('');
    setProjTech('');
    setProjGit('');
    setProjLive('');
    setProjImg('');
    setProjectEditorOpen(true);
  };

  const handleOpenEditProject = (proj) => {
    setEditingProject(proj);
    setProjTitle(proj.title || '');
    setProjDesc(proj.description || '');
    setProjTech(proj.techStack ? proj.techStack.join(', ') : '');
    setProjGit(proj.githubUrl || '');
    setProjLive(proj.liveUrl || '');
    setProjImg(proj.image || '');
    setProjectEditorOpen(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDesc.trim()) {
      alert('Title and Description are required.');
      return;
    }

    setProjectSaving(true);
    const techArray = projTech
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t !== '');

    const projectPayload = {
      title: projTitle,
      description: projDesc,
      techStack: techArray,
      githubUrl: projGit,
      liveUrl: projLive,
      image: projImg
    };

    try {
      const url = editingProject ? `${PROJECTS_API}/${editingProject._id}` : PROJECTS_API;
      const method = editingProject ? 'PUT' : 'POST';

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
        setSuccess(editingProject ? 'Project updated in-place!' : 'New Project added in-place!');
        setProjectEditorOpen(false);
        
        // Refresh project list
        const res = await fetch(PROJECTS_API, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const projData = await res.json();
        if (projData.success) {
          setProjects(projData.projects);
        }
        setTimeout(() => setSuccess(''), 3000);
      } else {
        alert(data.message || 'Operation failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating project details.');
    } finally {
      setProjectSaving(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      const response = await fetch(`${PROJECTS_API}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setSuccess('Project deleted live!');
        setProjects(projects.filter(p => p._id !== id));
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getInitials = (userName) => {
    if (!userName) return 'DEV';
    return userName.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  };

  const renderMinimalistCanvas = () => {
    const nameUpper = name ? name.toUpperCase() : 'MINAMI SL';
    const nameParts = nameUpper.split(' ');
    const displayFirstName = nameParts[0] || 'MINAMI';
    const displayLastName = nameParts.slice(1).join(' ') || 'SL.';

    const timelineItems = skills._experience || [];
    const coreValues = skills._coreValues || [];

    const templates = {
      'minimal-apple': {
        bg: '#0a0804',
        surface: '#141008',
        card: '#1a1510',
        border: '#2a2018',
        accent: '#FF9933',
        accent2: '#E8B04B',
        text: '#FAF6EE',
        textMuted: '#8a7a60',
        fontTitle: "'Fraunces', serif",
        fontBody: "'DM Mono', monospace",
        fontAccent: "'Syne', sans-serif",
        borderRadius: '0px',
        avatarFrameBorder: '1px solid var(--border)',
        avatarGlow: 'none'
      },
      'minimal': {
        bg: '#0a0804',
        surface: '#141008',
        card: '#1a1510',
        border: '#2a2018',
        accent: '#FF9933',
        accent2: '#E8B04B',
        text: '#FAF6EE',
        textMuted: '#8a7a60',
        fontTitle: "'Fraunces', serif",
        fontBody: "'DM Mono', monospace",
        fontAccent: "'Syne', sans-serif",
        borderRadius: '0px',
        avatarFrameBorder: '1px solid var(--border)',
        avatarGlow: 'none'
      },
      'minimal-vercel': {
        bg: '#000000',
        surface: '#0a0a0a',
        card: '#0a0a0a',
        border: '#262626',
        accent: '#ffffff',
        accent2: '#a3a3a3',
        text: '#ffffff',
        textMuted: '#888888',
        fontTitle: "'Inter', sans-serif",
        fontBody: "'Inter', sans-serif",
        fontAccent: "'Inter', sans-serif",
        borderRadius: '8px',
        avatarFrameBorder: '1px solid #262626',
        avatarGlow: 'none'
      },
      'minimal-linear': {
        bg: '#0b0c10',
        surface: 'rgba(255, 255, 255, 0.01)',
        card: 'rgba(255, 255, 255, 0.01)',
        border: 'rgba(255, 255, 255, 0.04)',
        accent: '#5e6ad2',
        accent2: '#4b55c4',
        text: '#f7f8fa',
        textMuted: '#9499a1',
        fontTitle: "'Inter', sans-serif",
        fontBody: "'Inter', sans-serif",
        fontAccent: "'Inter', sans-serif",
        borderRadius: '12px',
        avatarFrameBorder: '1px solid rgba(255, 255, 255, 0.05)',
        avatarGlow: '0px 4px 20px rgba(94, 106, 210, 0.2)'
      },
      'minimal-notion': {
        bg: '#fbfbfa',
        surface: '#ffffff',
        card: '#ffffff',
        border: '#e1e1e0',
        accent: '#37352f',
        accent2: '#5f5e5b',
        text: '#37352f',
        textMuted: '#7c7b77',
        fontTitle: "system-ui, -apple-system, sans-serif",
        fontBody: "system-ui, -apple-system, sans-serif",
        fontAccent: "system-ui, -apple-system, sans-serif",
        borderRadius: '4px',
        avatarFrameBorder: '1px solid #e1e1e0',
        avatarGlow: 'none'
      },
      'minimal-monochrome': {
        bg: '#ffffff',
        surface: '#ffffff',
        card: '#ffffff',
        border: '#000000',
        accent: '#000000',
        accent2: '#666666',
        text: '#000000',
        textMuted: '#666666',
        fontTitle: "'Courier New', monospace",
        fontBody: "'Courier New', monospace",
        fontAccent: "'Courier New', monospace",
        borderRadius: '0px',
        avatarFrameBorder: '1px solid #000000',
        avatarGlow: 'none'
      }
    };

    const tmpl = templates[selectedTemplate] || templates['minimal-apple'];

    return (
      <div className="minami-canvas-body">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&family=Fraunces:ital,wght@0,300;0,600;1,300&family=Inter:wght@300;400;500;600;700;800&display=swap');
          
          .minami-canvas-body {
            --bg: ${tmpl.bg};
            --surface: ${tmpl.surface};
            --card: ${tmpl.card};
            --border: ${tmpl.border};
            --saffron: ${tmpl.accent};
            --gold: ${tmpl.accent2};
            --cream: ${tmpl.text};
            --muted: ${tmpl.textMuted};
            --white: ${tmpl.text};
            --font-title: ${tmpl.fontTitle};
            --font-body: ${tmpl.fontBody};
            --font-accent: ${tmpl.fontAccent};
            --border-radius: ${tmpl.borderRadius};
            
            background: var(--bg);
            color: var(--white);
            font-family: var(--font-body);
            padding: 30px;
            border-radius: var(--border-radius);
            box-sizing: border-box;
            text-align: left;
            border: 1px solid var(--border);
          }

          .hero-minami-canvas {
            display: grid;
            grid-template-columns: 1fr 200px;
            gap: 30px;
            align-items: center;
            margin-bottom: 40px;
          }

          .hero-tag-minami-canvas {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(255,153,51,0.08);
            border: 1px solid rgba(255,153,51,0.2);
            padding: 4px 10px;
            font-size: 10px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: var(--saffron);
            margin-bottom: 15px;
            font-family: var(--font-accent);
          }

          .hero-name-minami-canvas {
            font-family: var(--font-title);
            font-size: 40px;
            font-weight: 300;
            line-height: 1.1;
            color: var(--cream);
            margin: 0 0 10px 0;
            text-transform: uppercase;
          }
          .hero-name-minami-canvas em {
            font-style: italic;
            color: var(--saffron);
          }

          .hero-title-minami-canvas {
            font-family: var(--font-body);
            font-size: 12px;
            color: var(--muted);
            letter-spacing: 0.08em;
            margin: 0 0 15px 0;
          }
          .hero-title-minami-canvas .highlight-minami-canvas { color: var(--gold); }

          .hero-bio-minami-canvas {
            font-size: 13px;
            line-height: 1.7;
            color: var(--muted);
            margin: 0 0 20px 0;
          }

          .avatar-frame-minami-canvas {
            position: relative;
            width: 200px;
            height: 250px;
            border: ${tmpl.avatarFrameBorder};
            background: var(--card);
            border-radius: var(--border-radius);
            box-shadow: ${tmpl.avatarGlow};
          }
          .avatar-frame-minami-canvas::before {
            content: '';
            position: absolute;
            inset: -6px -6px 6px 6px;
            border: 1px solid var(--saffron);
            opacity: 0.3;
            z-index: 1;
            pointer-events: none;
            display: ${selectedTemplate === 'minimal-apple' || selectedTemplate === 'minimal' ? 'block' : 'none'};
          }

          .minami-canvas-avatar-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: var(--border-radius);
          }

          .minami-canvas-skills-section {
            background: var(--surface);
            padding: 24px;
            border: 1px solid var(--border);
            margin-bottom: 45px;
            border-radius: var(--border-radius);
          }
          
          .minami-canvas-skill-card {
            background: var(--card);
            border: 1px solid var(--border);
            padding: 16px;
            border-radius: var(--border-radius);
          }

          .minami-canvas-skill-title {
            font-family: var(--font-accent);
            font-size: 12px;
            font-weight: 700;
            color: var(--cream);
            letter-spacing: 0.05em;
          }

          .minami-canvas-projects-section {
            background: var(--bg);
          }
          
          .minami-canvas-proj-card {
            background: var(--card);
            border: 1px solid var(--border);
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            border-radius: var(--border-radius);
          }

          .minami-canvas-proj-title {
            font-family: var(--font-accent);
            font-size: 14px;
            font-weight: 700;
            color: var(--cream);
          }

          .minami-canvas-proj-desc {
            font-size: 11px;
            color: var(--muted);
            line-height: 1.6;
          }
        `}</style>

        {/* 1. HERO BLOCK */}
        <div className="hero-minami-canvas">
          <div className="hero-left-minami-canvas">
            <div className="hero-tag-minami-canvas">◉ MINAMI WORKSPACE ACTIVE</div>
            
            <div className="editable-container name-editable">
              {editingField === 'name' ? (
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input name-input"
                />
              ) : (
                <h1 onClick={() => setEditingField('name')} className="hero-name-minami-canvas">
                  {displayFirstName} <em>{displayLastName}</em>
                  <span className="edit-pill-hint">Click to edit</span>
                </h1>
              )}
            </div>

            <div className="editable-container tagline-editable">
              {editingField === 'tagline' ? (
                <input 
                  type="text" 
                  value={tagline} 
                  onChange={(e) => setTagline(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input tagline-input"
                />
              ) : (
                <p onClick={() => setEditingField('tagline')} className="hero-title-minami-canvas">
                  ROLE // <span className="highlight-minami-canvas">{tagline || 'CLICK TO EDIT TAGLINE'}</span>
                  <span className="edit-pill-hint">Click to edit</span>
                </p>
              )}
            </div>

            <div className="editable-container bio-editable">
              {editingField === 'bio' ? (
                <textarea 
                  value={bio} 
                  onChange={(e) => setBio(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-textarea bio-textarea"
                />
              ) : (
                <p onClick={() => setEditingField('bio')} className="hero-bio-minami-canvas">
                  {bio || 'Click directly to edit biography details...'}
                  <span className="edit-pill-hint">Click to edit</span>
                </p>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div className="editable-container location-editable">
                <span onClick={() => setEditingField('location')} style={{ color: 'var(--gold)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  ◉ LOC: {location || 'CLICK TO SET'}
                </span>
              </div>
              <div className="editable-container email-editable">
                <span onClick={() => setEditingField('email')} style={{ color: 'var(--saffron)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  ✉ RELAY: {email || 'CLICK TO SET'}
                </span>
              </div>
            </div>
          </div>

          <div 
            className="editable-container avatar-editable" 
            onClick={triggerAvatarUpload}
            title="Click to Upload Avatar"
          >
            <div className="avatar-frame-minami-canvas">
              {profileImage ? (
                <img src={profileImage} alt="Avatar" className="minami-canvas-avatar-img" />
              ) : (
                <div className="avatar-placeholder-minami" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="avatar-initials-minami">{getInitials(name)}</span>
                </div>
              )}
              <div className="avatar-edit-overlay">
                <Camera size={18} />
                <span>Upload</span>
              </div>
            </div>
            {uploadingImage && <div className="avatar-uploading-spinner"></div>}
          </div>
        </div>

        {/* 2. SKILLS SECTION */}
        <div className="minami-canvas-skills-section">
          <div className="skills-section-header" style={{ marginBottom: '15px' }}>
            <span style={{ fontFamily: 'Syne', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--saffron)', textTransform: 'uppercase' }}>— TECHNICAL INDEX</span>
            {addingCategory ? (
              <div className="inline-add-category-box" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="text"
                  placeholder="Category Name"
                  value={newCategoryVal}
                  onChange={(e) => setNewCategoryVal(e.target.value)}
                  style={{ 
                    padding: '4px 10px', 
                    borderRadius: '4px', 
                    border: '1px solid var(--border)', 
                    background: 'rgba(255,255,255,0.05)', 
                    color: 'var(--cream)', 
                    fontSize: '12px',
                    width: '180px'
                  }}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      submitNewCategory();
                    }
                  }}
                />
                <button 
                  type="button" 
                  onClick={submitNewCategory}
                  style={{ 
                    padding: '4px 10px', 
                    background: 'var(--saffron)', 
                    color: 'var(--bg)', 
                    border: 'none', 
                    borderRadius: '4px', 
                    fontSize: '11px', 
                    fontWeight: 'bold',
                    cursor: 'pointer' 
                  }}
                >
                  Save
                </button>
                <button 
                  type="button" 
                  onClick={() => { setAddingCategory(false); setNewCategoryVal(''); }}
                  style={{ 
                    padding: '4px 10px', 
                    background: 'rgba(255,255,255,0.1)', 
                    color: 'var(--cream)', 
                    border: 'none', 
                    borderRadius: '4px', 
                    fontSize: '11px', 
                    cursor: 'pointer' 
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" onClick={handleAddNewSkillCategory} className="btn-add-category-canvas" style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--cream)' }}>
                + Add Category
              </button>
            )}
          </div>

          <div className="canvas-skills-grid">
            {Object.keys(skills).filter(k => !k.startsWith('_')).length > 0 ? (
              Object.keys(skills).filter(k => !k.startsWith('_')).map((catKey) => (
                <div key={catKey} className="minami-canvas-skill-card">
                  <div className="skill-card-header">
                    <span className="minami-canvas-skill-title">{catKey.toUpperCase().replace(/-/g, ' ')}</span>
                    <button type="button" onClick={() => handleDeleteSkillCategory(catKey)} className="btn-delete-skill-cat">
                      <X size={12} />
                    </button>
                  </div>
                  <div className="skill-tags-group">
                    {(skills[catKey] || []).map((tag, i) => (
                      <span key={i} className="skill-pill-editable" style={{ background: 'rgba(255,153,51,0.04)', color: 'var(--muted)', border: '1px solid var(--border)' }}>
                        <span>{tag}</span>
                        <button type="button" onClick={() => handleRemoveSkillTag(catKey, i)} className="remove-tag-btn">&times;</button>
                      </span>
                    ))}
                    <button type="button" onClick={() => handleAddSkillTag(catKey)} className="btn-add-pill-canvas" style={{ color: 'var(--saffron)', borderColor: 'var(--border)' }}>+ Tag</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-skills-placeholder" onClick={handleAddNewSkillCategory}>
                <span>No skill categories added. Click here to configure!</span>
              </div>
            )}
          </div>
        </div>

        {/* 3. PROJECTS SECTION */}
        <div className="minami-canvas-projects-section">
          <div className="projects-section-header" style={{ marginBottom: '15px' }}>
            <span style={{ fontFamily: 'Syne', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--saffron)', textTransform: 'uppercase' }}>— VISUAL SHOWCASES</span>
            <button type="button" onClick={handleOpenAddProject} className="btn-add-project-canvas" style={{ background: 'var(--saffron)', color: 'var(--bg)' }}>
              + Add Showcase Card
            </button>
          </div>

          <div className="canvas-projects-grid">
            {projects.map((proj) => (
              <div key={proj._id} className="minami-canvas-proj-card">
                <div className="proj-card-image-box" style={{ height: '120px' }} onClick={() => handleOpenEditProject(proj)}>
                  {proj.image ? (
                    <img src={proj.image} alt={proj.title} className="proj-canvas-img" />
                  ) : (
                    <div className="proj-canvas-placeholder-img" style={{ background: 'var(--surface)' }}>
                      <FolderGit2 size={20} />
                      <span>Preview</span>
                    </div>
                  )}
                  <div className="proj-hover-edit-trigger">
                    <Edit size={12} />
                    <span>Edit</span>
                  </div>
                </div>
                <div className="minami-canvas-proj-title" onClick={() => handleOpenEditProject(proj)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{proj.title}</span>
                  <button type="button" onClick={() => handleDeleteProject(proj._id)} className="btn-delete-proj-canvas" style={{ background: 'transparent', border: 'none', color: '#ef4444' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
                <p className="minami-canvas-proj-desc" onClick={() => handleOpenEditProject(proj)}>
                  {proj.description ? (proj.description.length > 70 ? `${proj.description.slice(0, 70)}...` : proj.description) : 'Click to edit description...'}
                </p>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {(proj.techStack || []).slice(0, 3).map((t, i) => (
                    <span key={i} className="tech-badge" style={{ background: 'var(--surface)', color: 'var(--muted)', border: '1px solid var(--border)' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3.1 JOURNEY & ABOUT SECTION */}
        <section className="about-section-minami" id="about" style={{ marginTop: '50px', borderTop: '1px solid var(--border)', paddingTop: '40px' }}>
          <style>{`
            .about-section-minami {
              background: var(--bg);
              padding: 40px 0;
            }
            .section-label-minami {
              font-size: 10px;
              letter-spacing: 0.15em;
              color: var(--saffron);
              text-transform: uppercase;
              margin-bottom: 10px;
              display: flex;
              align-items: center;
              gap: 8px;
            }
            .section-label-minami::before {
              content: '';
              width: 12px; height: 1px;
              background: var(--saffron);
            }
            .section-title-minami {
              font-family: 'Fraunces', serif;
              font-size: 28px;
              font-weight: 300;
              color: var(--cream);
              margin-bottom: 20px;
            }
            .section-title-minami em {
              font-style: italic;
              color: var(--saffron);
            }
            .about-grid-minami {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              align-items: start;
              margin-top: 30px;
            }
            .timeline-minami { position: relative; }
            .timeline-minami::before {
              content: '';
              position: absolute;
              left: 0; top: 8px; bottom: 0;
              width: 1px;
              background: linear-gradient(to bottom, var(--saffron), transparent);
              opacity: 0.3;
            }
            .timeline-item-minami {
              padding-left: 20px;
              position: relative;
              margin-bottom: 30px;
            }
            .timeline-item-minami::before {
              content: '';
              position: absolute;
              left: -3px; top: 8px;
              width: 7px; height: 7px;
              background: var(--saffron);
              border-radius: 50%;
            }
            .timeline-year-minami {
              font-size: 11px;
              letter-spacing: 0.15em;
              color: var(--saffron);
              text-transform: uppercase;
              margin-bottom: 4px;
              font-weight: bold;
              cursor: pointer;
            }
            .timeline-role-minami {
              font-family: var(--font-accent);
              font-size: 14px;
              font-weight: 700;
              color: var(--cream);
              margin-bottom: 4px;
              cursor: pointer;
            }
            .timeline-co-minami {
              font-size: 12px;
              color: var(--muted);
              margin-bottom: 6px;
              cursor: pointer;
            }
            .timeline-desc-minami {
              font-size: 12px;
              line-height: 1.6;
              color: var(--muted);
              cursor: pointer;
            }

            .values-list-minami { list-style: none; padding: 0; margin: 0; }
            .values-list-minami li {
              display: flex;
              align-items: flex-start;
              gap: 12px;
              padding: 15px 0;
              border-bottom: 1px solid var(--border);
              font-size: 13px;
              color: var(--muted);
              line-height: 1.6;
            }
            .values-list-minami li::before {
              content: attr(data-icon);
              font-size: 16px;
              flex-shrink: 0;
              margin-top: 2px;
            }
            .value-title-minami {
              font-family: var(--font-title);
              font-size: 14px;
              font-weight: 700;
              color: var(--cream);
              display: block;
              margin-bottom: 4px;
              cursor: pointer;
            }
          `}</style>
          
          <div className="section-label-minami">Journey</div>
          <h2 className="section-title-minami">A little about <em>me</em></h2>

          <div className="about-grid-minami">
            <div className="timeline-minami">
              {timelineItems.map((item, idx) => (
                <div className="timeline-item-minami" key={idx}>
                  <div className="editable-container">
                    {editingTimeline?.index === idx && editingTimeline?.field === 'year' ? (
                      <input 
                        type="text"
                        value={item.year}
                        onChange={(e) => handleUpdateTimeline(idx, 'year', e.target.value)}
                        onBlur={() => setEditingTimeline(null)}
                        autoFocus
                        className="canvas-inline-input"
                        style={{ color: 'var(--saffron)' }}
                      />
                    ) : (
                      <div className="timeline-year-minami" onClick={() => setEditingTimeline({ index: idx, field: 'year' })}>
                        {item.year || '2024 – PRESENT'}
                        <span className="edit-pill-hint">Edit Year</span>
                      </div>
                    )}
                  </div>

                  <div className="editable-container">
                    {editingTimeline?.index === idx && editingTimeline?.field === 'role' ? (
                      <input 
                        type="text"
                        value={item.role}
                        onChange={(e) => handleUpdateTimeline(idx, 'role', e.target.value)}
                        onBlur={() => setEditingTimeline(null)}
                        autoFocus
                        className="canvas-inline-input"
                        style={{ color: 'var(--cream)' }}
                      />
                    ) : (
                      <div className="timeline-role-minami" onClick={() => setEditingTimeline({ index: idx, field: 'role' })}>
                        {item.role || 'Role Title'}
                        <span className="edit-pill-hint">Edit Role</span>
                      </div>
                    )}
                  </div>

                  <div className="editable-container">
                    {editingTimeline?.index === idx && editingTimeline?.field === 'company' ? (
                      <input 
                        type="text"
                        value={item.company}
                        onChange={(e) => handleUpdateTimeline(idx, 'company', e.target.value)}
                        onBlur={() => setEditingTimeline(null)}
                        autoFocus
                        className="canvas-inline-input"
                        style={{ color: 'var(--muted)' }}
                      />
                    ) : (
                      <div className="timeline-co-minami" onClick={() => setEditingTimeline({ index: idx, field: 'company' })}>
                        {item.company || 'Company · Location'}
                        <span className="edit-pill-hint">Edit Company</span>
                      </div>
                    )}
                  </div>

                  <div className="editable-container">
                    {editingTimeline?.index === idx && editingTimeline?.field === 'desc' ? (
                      <textarea 
                        value={item.desc}
                        onChange={(e) => handleUpdateTimeline(idx, 'desc', e.target.value)}
                        onBlur={() => setEditingTimeline(null)}
                        autoFocus
                        className="canvas-inline-textarea"
                        rows={2}
                      />
                    ) : (
                      <div className="timeline-desc-minami" onClick={() => setEditingTimeline({ index: idx, field: 'desc' })}>
                        {item.desc || 'Task details...'}
                        <span className="edit-pill-hint">Edit Description</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="about-right">
              <div className="editable-container">
                {editingField === 'bio' ? (
                  <textarea 
                    value={bio} 
                    onChange={(e) => setBio(e.target.value)} 
                    onBlur={() => setEditingField(null)}
                    autoFocus
                    className="canvas-inline-textarea bio-textarea"
                    rows={4}
                  />
                ) : (
                  <p onClick={() => setEditingField('bio')} style={{ fontSize: '0.85rem', lineHeight: '2', color: 'rgba(245,230,200,0.65)', marginBottom: '2.5rem', cursor: 'pointer', position: 'relative' }}>
                    {bio || 'I grew up fascinated by how technology could bridge complex visual structures and operational systems...'}
                    <span className="edit-pill-hint">Click to edit bio</span>
                  </p>
                )}
              </div>

              <ul className="values-list-minami">
                {coreValues.map((val, idx) => (
                  <li key={idx} data-icon={val.icon || '🇮🇳'}>
                    <div>
                      <div className="editable-container" style={{ display: 'inline-block' }}>
                        {editingValue?.index === idx && editingValue?.field === 'icon' ? (
                          <input 
                            type="text"
                            value={val.icon}
                            onChange={(e) => handleUpdateValue(idx, 'icon', e.target.value)}
                            onBlur={() => setEditingValue(null)}
                            autoFocus
                            style={{ width: '40px', background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--cream)', fontSize: '0.85rem', padding: '2px' }}
                          />
                        ) : (
                          <span onClick={() => setEditingValue({ index: idx, field: 'icon' })} style={{ cursor: 'pointer', marginRight: '6px' }} title="Edit Icon">
                            {val.icon}
                          </span>
                        )}
                      </div>

                      <div className="editable-container" style={{ display: 'inline-block' }}>
                        {editingValue?.index === idx && editingValue?.field === 'title' ? (
                          <input 
                            type="text"
                            value={val.title}
                            onChange={(e) => handleUpdateValue(idx, 'title', e.target.value)}
                            onBlur={() => setEditingValue(null)}
                            autoFocus
                            className="canvas-inline-input"
                            style={{ color: 'var(--cream)', fontWeight: 'bold' }}
                          />
                        ) : (
                          <span className="value-title-minami" onClick={() => setEditingValue({ index: idx, field: 'title' })}>
                            {val.title}
                            <span className="edit-pill-hint">Edit Title</span>
                          </span>
                        )}
                      </div>

                      <div className="editable-container">
                        {editingValue?.index === idx && editingValue?.field === 'desc' ? (
                          <textarea 
                            value={val.desc}
                            onChange={(e) => handleUpdateValue(idx, 'desc', e.target.value)}
                            onBlur={() => setEditingValue(null)}
                            autoFocus
                            className="canvas-inline-textarea"
                            rows={2}
                          />
                        ) : (
                          <span onClick={() => setEditingValue({ index: idx, field: 'desc' })} style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(245,230,200,0.5)', marginTop: '4px', cursor: 'pointer' }}>
                            {val.desc}
                            <span className="edit-pill-hint">Edit Value Details</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3.2 CONTACT DECK SECTION */}
        <section className="contact-section-minami" id="contact" style={{ marginTop: '50px', borderTop: '1px solid var(--border)', paddingTop: '40px' }}>
          <style>{`
            .contact-section-minami {
              background: var(--surface);
              padding: 60px 20px;
              text-align: center;
              position: relative;
              overflow: hidden;
              border-radius: 8px;
            }
            .contact-section-minami::before {
              content: 'नमस्ते';
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              font-family: 'Fraunces', serif;
              font-size: 12rem;
              font-weight: 300;
              color: rgba(255,153,51,0.02);
              pointer-events: none;
              white-space: nowrap;
              letter-spacing: 0.1em;
              z-index: 0;
            }
            .contact-inner-minami { position: relative; z-index: 1; }
            .contact-email-minami {
              font-family: 'Fraunces', serif;
              font-size: 28px;
              font-weight: 300;
              font-style: italic;
              color: var(--cream);
              text-decoration: none;
              display: inline-block;
              margin: 20px 0;
              transition: color 0.2s;
              letter-spacing: 0.02em;
              cursor: pointer;
            }
            .contact-email-minami:hover { color: var(--saffron); }

            .social-row-minami {
              display: flex;
              justify-content: center;
              gap: 15px;
              margin-top: 30px;
              flex-wrap: wrap;
            }
            .social-link-minami {
              display: flex;
              align-items: center;
              gap: 6px;
              padding: 8px 16px;
              border: 1px solid var(--border);
              color: var(--muted);
              text-decoration: none;
              font-size: 11px;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              transition: all 0.2s;
            }
            .social-link-minami:hover {
              border-color: var(--saffron);
              color: var(--saffron);
              background: rgba(255,153,51,0.04);
            }
          `}</style>
          
          <div className="contact-inner-minami">
            <div className="section-label-minami" style={{ justifyContent: 'center' }}>Let's work together</div>
            <h2 className="section-title-minami" style={{ textAlign: 'center' }}>Have a project in <em>mind?</em></h2>
            
            <div className="editable-container" style={{ display: 'inline-block' }}>
              {editingField === 'email' ? (
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input"
                  style={{ fontSize: '24px', textAlign: 'center', color: 'var(--cream)', fontStyle: 'italic', fontFamily: 'Fraunces, serif', background: 'var(--bg)', border: '1px solid var(--border)', padding: '5px' }}
                />
              ) : (
                <span 
                  onClick={() => setEditingField('email')}
                  className="contact-email-minami"
                >
                  {email || 'minami@example.com'}
                  <span className="edit-pill-hint">Click to edit email</span>
                </span>
              )}
            </div>
            
            <br />
            <div className="editable-container" style={{ display: 'inline-block' }}>
              {editingField === 'location' ? (
                <input 
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input"
                  style={{ fontSize: '12px', textAlign: 'center', color: 'var(--muted)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '5px' }}
                />
              ) : (
                <p onClick={() => setEditingField('location')} style={{ fontSize: '12px', color: 'var(--muted)', letterSpacing: '0.08em', margin: '10px 0 20px 0', cursor: 'pointer' }}>
                  Based in {location || 'Bangalore, India'} · Available for freelance & full-time
                  <span className="edit-pill-hint">Click to edit location</span>
                </p>
              )}
            </div>

            <div className="social-row-minami">
              <a href="#" className="social-link-minami" onClick={(e) => e.preventDefault()}>⬡ GitHub</a>
              <a href="#" className="social-link-minami" onClick={(e) => e.preventDefault()}>in LinkedIn</a>
              <a href="#" className="social-link-minami" onClick={(e) => e.preventDefault()}>𝕏 Twitter</a>
              <div className="editable-container" style={{ display: 'inline-block' }}>
                {editingField === 'resume' ? (
                  <input 
                    type="text"
                    value={resumeUrl}
                    placeholder="Resume URL"
                    onChange={(e) => setResumeUrl(e.target.value)}
                    onBlur={() => setEditingField(null)}
                    autoFocus
                    className="canvas-inline-input"
                    style={{ fontSize: '11px', color: 'var(--saffron)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '4px' }}
                  />
                ) : (
                  <span onClick={() => setEditingField('resume')} className="social-link-minami" style={{ cursor: 'pointer' }}>
                    ↗ Resume
                    <span className="edit-pill-hint">Edit Resume</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. FOOTER */}
        <footer className="footer-minami">
          <style>{`
            .footer-minami {
              padding: 20px 0;
              border-top: 1px solid var(--border);
              display: flex;
              justify-content: space-between;
              align-items: center;
              background: var(--bg);
              margin-top: 50px;
            }
            .footer-copy-minami {
              font-size: 11px;
              letter-spacing: 0.08em;
              color: var(--muted);
            }
            .footer-made-minami {
              font-size: 11px;
              letter-spacing: 0.08em;
              color: var(--muted);
            }
            .footer-made-minami span { color: var(--saffron); }
          `}</style>
          <div className="footer-copy-minami">© {new Date().getFullYear()} {name || 'Minami SL'}. All rights reserved.</div>
          <div className="footer-made-minami">Designed & built with <span>♥</span> in {location || 'Bangalore, India'}</div>
        </footer>
      </div>
    );
  };

  const renderCyberpunkCanvas = () => {
    const nameUpper = name ? name.toUpperCase() : 'GRID_AGENT';
    const nameParts = nameUpper.split(' ');
    const displayFirstName = nameParts[0] || 'AGENT';
    const displayLastName = nameParts.slice(1).join(' ') || 'GRID';

    const cyberTimelineItems = skills._cyberExperience || [];
    const cyberContactInfo = skills._cyberContact || {
      email: 'cyberpunk@codespace.dev',
      linkedin: 'in/cyberpunk-ml',
      github: '@cyberpunk-ai',
      huggingface: 'cyberpunk',
      status: 'BASED IN NEO-TOKYO, GRID SECTION 9 · AVAILABLE GLOBALLY · RESPONSE WITHIN 24HRS'
    };

    const templates = {
      'cyberpunk-neon': {
        cyan: '#00f5ff',
        magenta: '#ff00aa',
        yellow: '#ffe600',
        dark: '#050a12',
        dark2: '#0a1220',
        dark3: '#0f1e30',
        grid: '#0d2135',
        text: '#c8e8ff',
        muted: '#4a7fa0',
        fontTitle: "'Orbitron', sans-serif",
        fontBody: "'Share Tech Mono', monospace",
        borderRadius: '0px',
        neonShadow: '0 0 20px rgba(255, 0, 170, 0.2)',
        cyanGlow: '0 0 15px rgba(0, 245, 255, 0.3)',
        textShadow: '0 0 10px #ff00aa',
        borderStyle: '2px solid var(--magenta)'
      },
      'cyberpunk': {
        cyan: '#00f5ff',
        magenta: '#ff00aa',
        yellow: '#ffe600',
        dark: '#050a12',
        dark2: '#0a1220',
        dark3: '#0f1e30',
        grid: '#0d2135',
        text: '#c8e8ff',
        muted: '#4a7fa0',
        fontTitle: "'Orbitron', sans-serif",
        fontBody: "'Share Tech Mono', monospace",
        borderRadius: '0px',
        neonShadow: '0 0 20px rgba(255, 0, 170, 0.2)',
        cyanGlow: '0 0 15px rgba(0, 245, 255, 0.3)',
        textShadow: '0 0 10px #ff00aa',
        borderStyle: '2px solid var(--magenta)'
      },
      'cyberpunk-terminal': {
        cyan: '#33ff33',
        magenta: '#11aa11',
        yellow: '#88ff88',
        dark: '#000000',
        dark2: '#050505',
        dark3: '#0a0a0a',
        grid: '#113311',
        text: '#33ff33',
        muted: '#22aa22',
        fontTitle: "'Share Tech Mono', monospace",
        fontBody: "'Share Tech Mono', monospace",
        borderRadius: '0px',
        neonShadow: 'none',
        cyanGlow: 'none',
        textShadow: 'none',
        borderStyle: '2px solid var(--cyan)'
      },
      'cyberpunk-matrix': {
        cyan: '#00ff00',
        magenta: '#00aa00',
        yellow: '#aaffaa',
        dark: '#040a04',
        dark2: '#081208',
        dark3: '#0c1a0c',
        grid: '#0b260b',
        text: '#80ff80',
        muted: '#008000',
        fontTitle: "'Share Tech Mono', monospace",
        fontBody: "'Share Tech Mono', monospace",
        borderRadius: '0px',
        neonShadow: 'none',
        cyanGlow: 'none',
        textShadow: 'none',
        borderStyle: '2px solid var(--magenta)'
      },
      'cyberpunk-red-hacker': {
        cyan: '#ff3333',
        magenta: '#aa0000',
        yellow: '#ffe600',
        dark: '#0d0505',
        dark2: '#1a0a0a',
        dark3: '#260f0f',
        grid: '#3d1414',
        text: '#ffb3b3',
        muted: '#a34747',
        fontTitle: "'Orbitron', sans-serif",
        fontBody: "'Share Tech Mono', monospace",
        borderRadius: '2px',
        neonShadow: '0 0 20px rgba(255, 51, 51, 0.2)',
        cyanGlow: '0 0 15px rgba(255, 51, 51, 0.3)',
        textShadow: '0 0 10px rgba(255, 51, 51, 0.6)',
        borderStyle: '2px solid var(--cyan)'
      },
      'cyberpunk-digital-grid': {
        cyan: '#0077ff',
        magenta: '#7700ff',
        yellow: '#00ffff',
        dark: '#0b0f19',
        dark2: '#121a2e',
        dark3: '#1b2642',
        grid: '#213563',
        text: '#d1e3ff',
        muted: '#577cb8',
        fontTitle: "'Rajdhani', sans-serif",
        fontBody: "'Rajdhani', sans-serif",
        borderRadius: '6px',
        neonShadow: '0 0 20px rgba(119, 0, 255, 0.15)',
        cyanGlow: '0 0 15px rgba(0, 119, 255, 0.25)',
        textShadow: '0 0 10px var(--magenta)',
        borderStyle: '2px solid var(--cyan)'
      }
    };

    const tmpl = templates[selectedTemplate] || templates['cyberpunk-neon'];

    return (
      <div className="cyber-canvas-body scanline-overlay">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;600;700&display=swap');
          
          .cyber-canvas-body {
            --cyan: ${tmpl.cyan};
            --magenta: ${tmpl.magenta};
            --yellow: ${tmpl.yellow};
            --dark: ${tmpl.dark};
            --dark2: ${tmpl.dark2};
            --dark3: ${tmpl.dark3};
            --grid: ${tmpl.grid};
            --text: ${tmpl.text};
            --muted: ${tmpl.muted};
            --font-title: ${tmpl.fontTitle};
            --font-body: ${tmpl.fontBody};
            --border-radius: ${tmpl.borderRadius};
            --neon-shadow: ${tmpl.neonShadow};
            --cyan-glow: ${tmpl.cyanGlow};
            --text-shadow: ${tmpl.textShadow};
            --border-style: ${tmpl.borderStyle};
            
            background: var(--dark);
            color: var(--text);
            font-family: var(--font-body);
            padding: 30px;
            border-radius: var(--border-radius);
            border: var(--border-style);
            box-shadow: var(--neon-shadow);
            box-sizing: border-box;
            position: relative;
            text-align: left;
          }

          .cyber-canvas-body::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
            background-size: 100% 4px, 6px 100%;
            pointer-events: none;
            z-index: 10;
            border-radius: var(--border-radius);
            display: ${selectedTemplate?.includes('terminal') || selectedTemplate?.includes('matrix') ? 'block' : 'none'};
          }

          .hero-cyber-canvas {
            display: grid;
            grid-template-columns: 1fr 200px;
            align-items: center;
            border-bottom: 2px dashed var(--cyan);
            padding-bottom: 30px;
            margin-bottom: 40px;
            gap: 20px;
          }

          .cyber-avatar-frame {
            position: relative;
            width: 180px; height: 180px;
            border: 2px solid var(--cyan);
            box-shadow: var(--cyan-glow);
            overflow: hidden;
          }
          .cyber-avatar-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .cyber-avatar-frame::after {
            content: 'SYS_IMG';
            position: absolute;
            bottom: -8px; right: -8px;
            background: var(--cyan);
            color: var(--dark);
            font-size: 8px;
            font-weight: 900;
            padding: 2px 6px;
            letter-spacing: 0.1em;
          }

          .cyber-name-header {
            font-family: var(--font-title);
            font-size: 32px;
            font-weight: 900;
            color: #ffffff;
            text-shadow: var(--text-shadow);
            margin: 0 0 10px 0;
            letter-spacing: 0.05em;
            text-transform: uppercase;
          }
          .cyber-name-header span {
            color: var(--cyan);
            text-shadow: var(--text-shadow);
          }

          .cyber-tagline-text {
            font-family: var(--font-body);
            font-size: 12px;
            color: var(--yellow);
            text-shadow: 0 0 5px rgba(255, 230, 0, 0.4);
            margin: 0 0 15px 0;
            text-transform: uppercase;
            letter-spacing: 0.1em;
          }

          .cyber-bio-text {
            font-family: var(--font-body);
            font-size: 14px;
            line-height: 1.6;
            color: var(--text);
            margin: 0 0 20px 0;
          }

          .cyber-skills-section {
            background: var(--dark2);
            border: 1px solid var(--grid);
            padding: 24px;
            margin-bottom: 45px;
            box-shadow: inset 0 0 15px rgba(0, 245, 255, 0.05);
          }
          
          .cyber-skill-card {
            background: rgba(13, 33, 53, 0.3);
            border: 1px solid rgba(0, 245, 255, 0.2);
            padding: 16px;
          }

          .cyber-skill-title {
            font-family: var(--font-title);
            font-size: 11px;
            font-weight: 700;
            color: var(--cyan);
            letter-spacing: 0.1em;
          }

          .cyber-projects-section {
            background: var(--dark);
          }
          
          .cyber-proj-card {
            background: var(--dark2);
            border: 1px solid rgba(255, 0, 170, 0.2);
            padding: 20px;
            box-shadow: inset 0 0 15px rgba(255, 0, 170, 0.05);
          }

          .cyber-proj-title {
            font-family: var(--font-title);
            font-size: 13px;
            font-weight: 700;
            color: var(--magenta);
            text-shadow: var(--text-shadow);
          }
        `}</style>

        {/* 1. HERO BLOCK */}
        <div className="hero-cyber-canvas">
          <div className="hero-left-cyber-canvas">
            <div style={{ color: 'var(--cyan)', fontSize: '9px', marginBottom: '8px', letterSpacing: '0.2em' }}>
              &gt;&gt; UPLINK_ONLINE // ADMIN_PRESETS
            </div>

            <div className="editable-container name-editable">
              {editingField === 'name' ? (
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input name-input"
                />
              ) : (
                <h1 onClick={() => setEditingField('name')} className="cyber-name-header">
                  {displayFirstName} <span>{displayLastName}</span>
                  <span className="edit-pill-hint">Click to edit</span>
                </h1>
              )}
            </div>

            <div className="editable-container tagline-editable">
              {editingField === 'tagline' ? (
                <input 
                  type="text" 
                  value={tagline} 
                  onChange={(e) => setTagline(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input tagline-input"
                />
              ) : (
                <p onClick={() => setEditingField('tagline')} className="cyber-tagline-text">
                  [CLASSIFICATION]: // {tagline || 'CLICK_TO_DEFINE_TAGLINE'}
                  <span className="edit-pill-hint">Click to edit</span>
                </p>
              )}
            </div>

            <div className="editable-container bio-editable">
              {editingField === 'bio' ? (
                <textarea 
                  value={bio} 
                  onChange={(e) => setBio(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-textarea bio-textarea"
                />
              ) : (
                <p onClick={() => setEditingField('bio')} className="cyber-bio-text">
                  &gt;&gt; {bio || 'No bios trace logs detected. Click here to append core profile matrix...'}
                  <span className="edit-pill-hint">Click to edit</span>
                </p>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div className="editable-container location-editable">
                <span onClick={() => setEditingField('location')} style={{ color: 'var(--yellow)', fontSize: '10px', letterSpacing: '0.1em' }}>
                  [NODE]: {location || 'GRID_OFFLINE'}
                </span>
              </div>
              <div className="editable-container email-editable">
                <span onClick={() => setEditingField('email')} style={{ color: 'var(--cyan)', fontSize: '10px', letterSpacing: '0.1em' }}>
                  [COMMS]: {email || 'NO_RELAY'}
                </span>
              </div>
            </div>
          </div>

          <div 
            className="editable-container avatar-editable" 
            onClick={triggerAvatarUpload}
            title="Click to Upload"
          >
            <div className="cyber-avatar-frame">
              {profileImage ? (
                <img src={profileImage} alt="Avatar" className="minami-canvas-avatar-img" />
              ) : (
                <div className="avatar-placeholder-minami" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dark2)' }}>
                  <span className="avatar-initials-minami" style={{ color: 'var(--cyan)', fontSize: '3rem' }}>{getInitials(name)}</span>
                </div>
              )}
              <div className="avatar-edit-overlay">
                <Camera size={18} />
                <span>Upload</span>
              </div>
            </div>
            {uploadingImage && <div className="avatar-uploading-spinner"></div>}
          </div>
        </div>

        {/* 2. SKILLS SECTION */}
        <div className="cyber-skills-section">
          <div className="skills-section-header" style={{ marginBottom: '15px' }}>
            <span style={{ fontFamily: 'Orbitron', fontSize: '10px', letterSpacing: '0.2em', color: 'var(--cyan)' }}>&gt;&gt; TECHNICAL_COGNITION_MATRIX</span>
            {addingCategory ? (
              <div className="inline-add-category-box" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="text"
                  placeholder="NEW_NODE_NAME"
                  value={newCategoryVal}
                  onChange={(e) => setNewCategoryVal(e.target.value)}
                  style={{ 
                    padding: '4px 10px', 
                    borderRadius: '0px', 
                    border: '1px solid var(--cyan)', 
                    background: 'rgba(0,0,0,0.8)', 
                    color: 'var(--cyan)', 
                    fontFamily: 'Courier New, monospace',
                    fontSize: '12px',
                    width: '180px'
                  }}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      submitNewCategory();
                    }
                  }}
                />
                <button 
                  type="button" 
                  onClick={submitNewCategory}
                  style={{ 
                    padding: '4px 10px', 
                    background: 'var(--cyan)', 
                    color: '#000', 
                    border: 'none', 
                    borderRadius: '0px', 
                    fontSize: '11px', 
                    fontWeight: 'bold',
                    fontFamily: 'Orbitron',
                    cursor: 'pointer' 
                  }}
                >
                  SAVE
                </button>
                <button 
                  type="button" 
                  onClick={() => { setAddingCategory(false); setNewCategoryVal(''); }}
                  style={{ 
                    padding: '4px 10px', 
                    background: 'rgba(255,255,255,0.1)', 
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: '0px', 
                    fontSize: '11px', 
                    fontFamily: 'Orbitron',
                    cursor: 'pointer' 
                  }}
                >
                  CANCEL
                </button>
              </div>
            ) : (
              <button type="button" onClick={handleAddNewSkillCategory} className="btn-add-category-canvas" style={{ background: 'transparent', border: '1px dashed var(--cyan)', color: 'var(--cyan)' }}>
                + NEW_MATRIX_NODE
              </button>
            )}
          </div>

          <div className="canvas-skills-grid">
            {Object.keys(skills).filter(k => !k.startsWith('_')).length > 0 ? (
              Object.keys(skills).filter(k => !k.startsWith('_')).map((catKey) => (
                <div key={catKey} className="cyber-skill-card">
                  <div className="skill-card-header">
                    <span className="cyber-skill-title">:: {catKey.toUpperCase()}</span>
                    <button type="button" onClick={() => handleDeleteSkillCategory(catKey)} className="btn-delete-skill-cat">
                      <X size={12} />
                    </button>
                  </div>
                  <div className="skill-tags-group">
                    {(skills[catKey] || []).map((tag, i) => (
                      <span key={i} className="skill-pill-editable" style={{ background: 'rgba(0, 245, 255, 0.05)', color: 'var(--cyan)', border: '1px solid rgba(0, 245, 255, 0.3)' }}>
                        <span>{tag}</span>
                        <button type="button" onClick={() => handleRemoveSkillTag(catKey, i)} className="remove-tag-btn" style={{ color: 'var(--magenta)' }}>&times;</button>
                      </span>
                    ))}
                    <button type="button" onClick={() => handleAddSkillTag(catKey)} className="btn-add-pill-canvas" style={{ color: 'var(--yellow)', borderColor: 'rgba(255, 230, 0, 0.3)' }}>+ ADD</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-skills-placeholder" onClick={handleAddNewSkillCategory}>
                <span>No skill matrix node detected. Click to deploy first node!</span>
              </div>
            )}
          </div>
        </div>

        {/* 3. PROJECTS SECTION */}
        <div className="cyber-projects-section">
          <div className="projects-section-header" style={{ marginBottom: '15px' }}>
            <span style={{ fontFamily: 'Orbitron', fontSize: '10px', letterSpacing: '0.2em', color: 'var(--magenta)' }}>&gt;&gt; DEPLOYED_DECK_PROJECTS</span>
            <button type="button" onClick={handleOpenAddProject} className="btn-add-project-canvas" style={{ background: 'var(--magenta)', color: '#fff' }}>
              + DEPLOY_NEW_MODULE
            </button>
          </div>

          <div className="canvas-projects-grid">
            {projects.map((proj) => (
              <div key={proj._id} className="cyber-proj-card">
                <div className="proj-card-image-box" style={{ height: '120px', border: '1px solid rgba(255, 0, 170, 0.2)' }} onClick={() => handleOpenEditProject(proj)}>
                  {proj.image ? (
                    <img src={proj.image} alt={proj.title} className="proj-canvas-img" />
                  ) : (
                    <div className="proj-canvas-placeholder-img" style={{ background: 'var(--dark3)' }}>
                      <Terminal size={20} style={{ color: 'var(--cyan)' }} />
                      <span>SECURE_DATA</span>
                    </div>
                  )}
                  <div className="proj-hover-edit-trigger" style={{ background: 'rgba(5, 10, 18, 0.8)' }}>
                    <Edit size={12} />
                    <span>MODIFY_SYS</span>
                  </div>
                </div>
                <div className="cyber-proj-title" onClick={() => handleOpenEditProject(proj)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span>:: {proj.title}</span>
                  <button type="button" onClick={() => handleDeleteProject(proj._id)} className="btn-delete-proj-canvas" style={{ background: 'transparent', border: 'none', color: '#ff3333' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text)', fontFamily: 'Rajdhani', margin: '8px 0', lineHeight: '1.5' }} onClick={() => handleOpenEditProject(proj)}>
                  {proj.description ? (proj.description.length > 70 ? `${proj.description.slice(0, 70)}...` : proj.description) : 'No description logs. Click to write details...'}
                </p>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {(proj.techStack || []).slice(0, 3).map((t, i) => (
                    <span key={i} className="tech-badge" style={{ background: 'rgba(0, 245, 255, 0.05)', color: 'var(--cyan)', border: '1px solid rgba(0, 245, 255, 0.2)' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3.1 CYBERPUNK EXPERIENCE TIMELINE SECTION */}
        <div className="cyber-experience-section" style={{ background: 'var(--dark2)', border: '1px solid var(--grid)', padding: '40px 24px', marginBottom: '45px' }}>
          <style>{`
            .cyber-experience-section {
              position: relative;
            }
            .cyber-sec-header {
              font-family: var(--font-title);
              font-size: 20px;
              font-weight: 900;
              letter-spacing: 0.15em;
              color: #fff;
              text-transform: uppercase;
              display: flex;
              align-items: center;
              gap: 15px;
              margin-bottom: 40px;
              border-bottom: 1px solid rgba(0, 245, 255, 0.15);
              padding-bottom: 15px;
            }
            .cyber-sec-header span {
              color: var(--magenta);
              font-size: 14px;
            }
            .cyber-timeline {
              position: relative;
              padding-left: 30px;
            }
            .cyber-timeline::before {
              content: '';
              position: absolute;
              left: 10px; top: 0; bottom: 0;
              width: 2px;
              background: linear-gradient(to bottom, var(--magenta), var(--cyan), transparent);
            }
            .cyber-exp-item {
              position: relative;
              margin-bottom: 40px;
            }
            .cyber-exp-marker {
              position: absolute;
              left: -30px; top: 4px;
              color: var(--cyan);
              text-shadow: var(--text-shadow);
              font-size: 14px;
              background: var(--dark2);
              padding: 2px;
            }
            .cyber-exp-year {
              font-family: var(--font-body);
              font-size: 11px;
              color: var(--magenta);
              text-shadow: var(--text-shadow);
              margin-bottom: 6px;
              letter-spacing: 0.1em;
              cursor: pointer;
            }
            .cyber-exp-role {
              font-family: var(--font-title);
              font-size: 16px;
              font-weight: 700;
              color: #fff;
              margin-bottom: 4px;
              letter-spacing: 0.05em;
              cursor: pointer;
            }
            .cyber-exp-co {
              font-family: var(--font-body);
              font-size: 12px;
              color: var(--cyan);
              margin-bottom: 12px;
              text-transform: uppercase;
              cursor: pointer;
            }
            .cyber-exp-bullets {
              list-style: none;
              padding: 0; margin: 0;
            }
            .cyber-exp-bullets li {
              position: relative;
              font-family: var(--font-body);
              font-size: 13px;
              line-height: 1.6;
              color: var(--text);
              padding-left: 20px;
              margin-bottom: 8px;
              cursor: pointer;
            }
            .cyber-exp-bullets li::before {
              content: '▶';
              position: absolute;
              left: 0; top: 0;
              font-size: 9px;
              color: var(--cyan);
            }
          `}</style>

          <div className="cyber-sec-header">
            <span>04 /</span> EXPERIENCE
          </div>

          <div className="cyber-timeline">
            {cyberTimelineItems.map((exp, expIdx) => (
              <div className="cyber-exp-item" key={expIdx}>
                <div className="cyber-exp-marker">◇</div>
                
                <div className="editable-container">
                  {editingCyberTimeline?.index === expIdx && editingCyberTimeline?.field === 'year' ? (
                    <input 
                      type="text"
                      value={exp.year}
                      onChange={(e) => handleUpdateCyberTimeline(expIdx, 'year', e.target.value)}
                      onBlur={() => setEditingCyberTimeline(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--magenta)', fontFamily: 'Share Tech Mono' }}
                    />
                  ) : (
                    <div className="cyber-exp-year" onClick={() => setEditingCyberTimeline({ index: expIdx, field: 'year' })}>
                      {exp.year || 'YEAR – RANGE'}
                      <span className="edit-pill-hint">Edit Year</span>
                    </div>
                  )}
                </div>

                <div className="editable-container">
                  {editingCyberTimeline?.index === expIdx && editingCyberTimeline?.field === 'role' ? (
                    <input 
                      type="text"
                      value={exp.role}
                      onChange={(e) => handleUpdateCyberTimeline(expIdx, 'role', e.target.value)}
                      onBlur={() => setEditingCyberTimeline(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: '#fff', fontFamily: 'Orbitron' }}
                    />
                  ) : (
                    <h3 className="cyber-exp-role" onClick={() => setEditingCyberTimeline({ index: expIdx, field: 'role' })}>
                      {exp.role || 'ROLE TITLE'}
                      <span className="edit-pill-hint">Edit Role</span>
                    </h3>
                  )}
                </div>

                <div className="editable-container">
                  {editingCyberTimeline?.index === expIdx && editingCyberTimeline?.field === 'company' ? (
                    <input 
                      type="text"
                      value={exp.company}
                      onChange={(e) => handleUpdateCyberTimeline(expIdx, 'company', e.target.value)}
                      onBlur={() => setEditingCyberTimeline(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--cyan)', fontFamily: 'Share Tech Mono' }}
                    />
                  ) : (
                    <div className="cyber-exp-co" onClick={() => setEditingCyberTimeline({ index: expIdx, field: 'company' })}>
                      {exp.company || '// COMPANY NAME · PLACE'}
                      <span className="edit-pill-hint">Edit Company</span>
                    </div>
                  )}
                </div>

                <ul className="cyber-exp-bullets">
                  {(exp.bullets || []).map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>
                      <div className="editable-container">
                        {editingCyberBullet?.expIdx === expIdx && editingCyberBullet?.bulletIdx === bulletIdx ? (
                          <textarea 
                            value={bullet}
                            onChange={(e) => handleUpdateCyberBullet(expIdx, bulletIdx, e.target.value)}
                            onBlur={() => setEditingCyberBullet(null)}
                            autoFocus
                            className="canvas-inline-textarea"
                            rows={2}
                          />
                        ) : (
                          <span onClick={() => setEditingCyberBullet({ expIdx, bulletIdx })}>
                            {bullet || 'Syslog description details...'}
                            <span className="edit-pill-hint">Edit Log Bullet</span>
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 3.2 CYBERPUNK CONTACT DECK SECTION */}
        <div className="cyber-contact-section" style={{ background: 'var(--dark)', border: '1px solid var(--grid)', padding: '40px 24px', marginBottom: '45px' }}>
          <style>{`
            .cyber-contact-deck {
              text-align: center;
              position: relative;
            }
            .cyber-contact-title {
              font-family: 'Orbitron', sans-serif;
              font-size: 28px;
              font-weight: 900;
              letter-spacing: 0.1em;
              color: #fff;
              margin: 15px 0;
            }
            .cyber-contact-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
              gap: 15px;
              margin-top: 30px;
            }
            .cyber-contact-card {
              background: rgba(10, 18, 32, 0.6);
              border: 1px solid rgba(0, 245, 255, 0.15);
              padding: 20px 15px;
              transition: all 0.3s;
              cursor: pointer;
            }
            .cyber-contact-card:hover {
              border-color: var(--cyan);
              box-shadow: 0 0 15px rgba(0, 245, 255, 0.2);
              transform: translateY(-2px);
            }
            .cyber-contact-card-key {
              font-family: 'Share Tech Mono', monospace;
              font-size: 10px;
              color: var(--magenta);
              text-transform: uppercase;
              margin-bottom: 8px;
              letter-spacing: 0.1em;
            }
            .cyber-contact-card-val {
              font-family: 'Rajdhani', sans-serif;
              font-size: 13px;
              font-weight: 600;
              color: var(--cyan);
              text-shadow: 0 0 5px rgba(0, 245, 255, 0.3);
              word-break: break-all;
            }
            .cyber-contact-status-footer {
              margin-top: 35px;
              font-family: 'Share Tech Mono', monospace;
              font-size: 11px;
              color: var(--yellow);
              text-shadow: 0 0 5px rgba(255, 230, 0, 0.4);
              letter-spacing: 0.05em;
              cursor: pointer;
            }
          `}</style>

          <div className="cyber-contact-deck">
            <div className="cyber-sec-header" style={{ justifyContent: 'center' }}>
              <span>05 /</span> CONTACT
            </div>
            
            <h2 className="cyber-contact-title">LET'S BUILD SOMETHING</h2>
            <p style={{ fontFamily: 'Rajdhani', color: 'var(--text)', fontSize: '14px', maxWidth: '500px', margin: '0 auto' }}>
              Open to senior AI/ML roles, research collaborations, and high-impact consulting engagements.
            </p>

            <div className="cyber-contact-grid">
              <div className="cyber-contact-card">
                <div className="cyber-contact-card-key">Email</div>
                <div className="editable-container">
                  {editingCyberContact === 'email' ? (
                    <input 
                      type="text"
                      value={cyberContactInfo.email}
                      onChange={(e) => handleUpdateCyberContact('email', e.target.value)}
                      onBlur={() => setEditingCyberContact(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--cyan)', textAlign: 'center', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="cyber-contact-card-val" onClick={() => setEditingCyberContact('email')}>
                      {cyberContactInfo.email}
                      <span className="edit-pill-hint">Edit Email</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="cyber-contact-card">
                <div className="cyber-contact-card-key">LinkedIn</div>
                <div className="editable-container">
                  {editingCyberContact === 'linkedin' ? (
                    <input 
                      type="text"
                      value={cyberContactInfo.linkedin}
                      onChange={(e) => handleUpdateCyberContact('linkedin', e.target.value)}
                      onBlur={() => setEditingCyberContact(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--cyan)', textAlign: 'center', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="cyber-contact-card-val" onClick={() => setEditingCyberContact('linkedin')}>
                      {cyberContactInfo.linkedin}
                      <span className="edit-pill-hint">Edit LinkedIn</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="cyber-contact-card">
                <div className="cyber-contact-card-key">GitHub</div>
                <div className="editable-container">
                  {editingCyberContact === 'github' ? (
                    <input 
                      type="text"
                      value={cyberContactInfo.github}
                      onChange={(e) => handleUpdateCyberContact('github', e.target.value)}
                      onBlur={() => setEditingCyberContact(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--cyan)', textAlign: 'center', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="cyber-contact-card-val" onClick={() => setEditingCyberContact('github')}>
                      {cyberContactInfo.github}
                      <span className="edit-pill-hint">Edit GitHub</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="cyber-contact-card">
                <div className="cyber-contact-card-key">HuggingFace</div>
                <div className="editable-container">
                  {editingCyberContact === 'huggingface' ? (
                    <input 
                      type="text"
                      value={cyberContactInfo.huggingface}
                      onChange={(e) => handleUpdateCyberContact('huggingface', e.target.value)}
                      onBlur={() => setEditingCyberContact(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--cyan)', textAlign: 'center', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="cyber-contact-card-val" onClick={() => setEditingCyberContact('huggingface')}>
                      {cyberContactInfo.huggingface}
                      <span className="edit-pill-hint">Edit HuggingFace</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="editable-container" style={{ marginTop: '30px' }}>
              {editingCyberContact === 'status' ? (
                <input 
                  type="text"
                  value={cyberContactInfo.status}
                  onChange={(e) => handleUpdateCyberContact('status', e.target.value)}
                  onBlur={() => setEditingCyberContact(null)}
                  autoFocus
                  className="canvas-inline-input"
                  style={{ color: 'var(--yellow)', textAlign: 'center', fontFamily: 'Share Tech Mono', fontSize: '11px' }}
                />
              ) : (
                <div className="cyber-contact-status-footer" onClick={() => setEditingCyberContact('status')}>
                  // {cyberContactInfo.status}
                  <span className="edit-pill-hint">Edit Comms Status</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. FOOTER SYSTEM LAYER */}
        <footer style={{
          padding: '20px 0',
          borderTop: '1px solid #00f5ff15',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          position: 'relative',
          zIndex: 1,
          marginTop: '50px'
        }}>
          <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '11px', color: 'var(--muted)', letterSpacing: '2px', margin: 0 }}>
            © {new Date().getFullYear()} <span style={{ color: 'var(--cyan)' }}>{nameUpper}</span> – DESIGNED & CODED FROM SCRATCH
          </p>
          <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '11px', color: 'var(--muted)', letterSpacing: '2px', margin: 0 }}>
            {location ? location.toUpperCase() : 'MUMBAI, INDIA'} <span style={{ color: 'var(--cyan)' }}>//</span> {tagline ? tagline.toUpperCase() : 'ML ENGINEER'} <span style={{ color: 'var(--cyan)' }}>//</span> BUILT IN THE DARK
          </p>
        </footer>
      </div>
    );
  };

  const renderCorporateCanvas = () => {
    const nameUpper = name ? name.toUpperCase() : 'PREYANSH PATEL';
    const logoAcronym = name 
      ? name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 3).join('&').toUpperCase() 
      : 'P&A';

    const corporateEngagements = skills._corporateEngagements || [];
    const corporateVerticals = skills._corporateVerticals || [];
    const corporateContactCards = skills._corporateContactCards || {
      phone: "+91 99099 12345 · +91 79 2658 7890",
      email: "patelpreyansh1409@gmail.com",
      office: "304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009",
      hours: "Mon-Sat: 9.30 AM - 7.00 PM"
    };

    const templates = {
      'corporate-ca': {
        navy: '#0a1628',
        navy2: '#132444',
        gold: '#b8922a',
        gold2: '#c9a84c',
        border: '#e8e0d0',
        text: '#1a1a2e',
        muted: '#6b7280',
        offwhite: '#f8f7f4',
        fontTitle: "'Playfair Display', serif",
        fontBody: "'Nunito Sans', sans-serif",
        borderRadius: '0px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
      },
      'corporate': {
        navy: '#0a1628',
        navy2: '#132444',
        gold: '#b8922a',
        gold2: '#c9a84c',
        border: '#e8e0d0',
        text: '#1a1a2e',
        muted: '#6b7280',
        offwhite: '#f8f7f4',
        fontTitle: "'Playfair Display', serif",
        fontBody: "'Nunito Sans', sans-serif",
        borderRadius: '0px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
      },
      'corporate-saas': {
        navy: '#0f172a',
        navy2: '#1e293b',
        gold: '#0284c7',
        gold2: '#38bdf8',
        border: '#e2e8f0',
        text: '#0f172a',
        muted: '#64748b',
        offwhite: '#f8fafc',
        fontTitle: "'Inter', sans-serif",
        fontBody: "'Inter', sans-serif",
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)'
      },
      'corporate-saas-founder': {
        navy: '#312e81',
        navy2: '#4338ca',
        gold: '#6366f1',
        gold2: '#818cf8',
        border: '#e0e7ff',
        text: '#1e1b4b',
        muted: '#4f46e5',
        offwhite: '#eef2ff',
        fontTitle: "'Plus Jakarta Sans', sans-serif",
        fontBody: "'Plus Jakarta Sans', sans-serif",
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.1), 0 4px 6px -2px rgba(99, 102, 241, 0.05)'
      },
      'corporate-enterprise': {
        navy: '#1e3a8a',
        navy2: '#1d4ed8',
        gold: '#2563eb',
        gold2: '#3b82f6',
        border: '#dbeafe',
        text: '#1e293b',
        muted: '#475569',
        offwhite: '#eff6ff',
        fontTitle: "'Montserrat', sans-serif",
        fontBody: "'Inter', sans-serif",
        borderRadius: '4px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      },
      'corporate-linkedin': {
        navy: '#0077b5',
        navy2: '#005582',
        gold: '#0077b5',
        gold2: '#0a66c2',
        border: '#e0e0e0',
        text: '#191919',
        muted: '#666666',
        offwhite: '#f3f2ef',
        fontTitle: "system-ui, -apple-system, sans-serif",
        fontBody: "system-ui, -apple-system, sans-serif",
        borderRadius: '8px',
        boxShadow: 'none'
      }
    };

    const tmpl = templates[selectedTemplate] || templates['corporate-ca'];

    return (
      <div className="corporate-canvas-body">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Nunito+Sans:wght@300;400;600;700&family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;600;700&family=Montserrat:wght@300;400;600;700&display=swap');
          
          .corporate-canvas-body {
            --navy: ${tmpl.navy};
            --navy2: ${tmpl.navy2};
            --gold: ${tmpl.gold};
            --gold2: ${tmpl.gold2};
            --border: ${tmpl.border};
            --text: ${tmpl.text};
            --muted: ${tmpl.muted};
            --offwhite: ${tmpl.offwhite};
            --font-title: ${tmpl.fontTitle};
            --font-body: ${tmpl.fontBody};
            --border-radius: ${tmpl.borderRadius};
            
            font-family: var(--font-body);
            background: #ffffff;
            color: var(--text);
            padding: 0;
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: ${tmpl.boxShadow};
            box-sizing: border-box;
            text-align: left;
          }

          .ca-nav-brand-bar {
            background: var(--navy);
            padding: 15px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid var(--gold2);
          }

          .ca-acronym-logo {
            width: 36px; height: 36px;
            border-radius: 50%;
            background: var(--gold2);
            color: var(--navy);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: var(--font-title);
            font-weight: 700;
            font-size: 12px;
          }

          .ca-brand-text {
            font-family: var(--font-title);
            font-size: 14px;
            color: #ffffff;
            font-weight: 600;
            letter-spacing: 0.05em;
          }
          .ca-brand-text span {
            color: #e8d5a0;
            font-style: italic;
          }

          .hero-corporate-canvas {
            display: grid;
            grid-template-columns: 1fr 200px;
            gap: 30px;
            align-items: center;
            padding: 40px 30px;
            background: var(--offwhite);
            border-bottom: 1px solid var(--border);
          }

          .ca-name-title {
            font-family: var(--font-title);
            font-size: 34px;
            font-weight: 700;
            color: var(--navy);
            margin: 0 0 10px 0;
          }
          .ca-name-title span {
            color: var(--gold);
            font-style: italic;
          }

          .ca-tagline-text {
            font-size: 13px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--gold);
            margin: 0 0 15px 0;
          }

          .ca-bio-text {
            font-size: 13.5px;
            line-height: 1.7;
            color: var(--muted);
            margin: 0 0 20px 0;
          }

          .ca-avatar-frame {
            position: relative;
            width: 160px; height: 200px;
            border: 2px solid var(--gold2);
            box-shadow: 0 4px 15px rgba(0,0,0,0.06);
            border-radius: var(--border-radius);
            overflow: hidden;
          }
          .ca-avatar-frame img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .ca-skills-section {
            background: #ffffff;
            padding: 30px;
            border-bottom: 1px solid var(--border);
          }

          .ca-skill-card {
            background: var(--offwhite);
            border: 1px solid var(--border);
            padding: 16px;
            border-radius: var(--border-radius);
          }

          .ca-skill-title {
            font-family: var(--font-title);
            font-size: 12px;
            font-weight: 700;
            color: var(--navy);
            letter-spacing: 0.02em;
          }

          .ca-projects-section {
            background: var(--offwhite);
            padding: 30px;
          }

          .ca-proj-card {
            background: #ffffff;
            border: 1px solid var(--border);
            border-top: 2px solid var(--gold2);
            padding: 20px;
            border-radius: var(--border-radius);
          }

          .ca-proj-title {
            font-family: var(--font-title);
            font-size: 14px;
            font-weight: 700;
            color: var(--navy);
          }
        `}</style>

        {/* 1. CA BRAND BAR */}
        <div className="ca-nav-brand-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="ca-acronym-logo">{logoAcronym}</div>
            <span className="ca-brand-text">{nameUpper} &amp; <span>ASSOCIATES</span></span>
          </div>
          <span style={{ color: '#94a3b8', fontSize: '10px', fontWeight: 700 }}>EXECUTIVE WORKSPACE</span>
        </div>

        {/* 2. HERO BLOCK */}
        <div className="hero-corporate-canvas">
          <div className="hero-left-corporate-canvas">
            <div className="editable-container name-editable">
              {editingField === 'name' ? (
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input name-input"
                />
              ) : (
                <h1 onClick={() => setEditingField('name')} className="ca-name-title">
                  {name || 'CLICK TO EDIT NAME'}
                  <span className="edit-pill-hint">Click to edit</span>
                </h1>
              )}
            </div>

            <div className="editable-container tagline-editable">
              {editingField === 'tagline' ? (
                <input 
                  type="text" 
                  value={tagline} 
                  onChange={(e) => setTagline(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-input tagline-input"
                />
              ) : (
                <p onClick={() => setEditingField('tagline')} className="ca-tagline-text">
                  FIRM DESIGNATION // {tagline || 'EXECUTIVE ADVISOR'}
                  <span className="edit-pill-hint">Click to edit</span>
                </p>
              )}
            </div>

            <div className="editable-container bio-editable">
              {editingField === 'bio' ? (
                <textarea 
                  value={bio} 
                  onChange={(e) => setBio(e.target.value)} 
                  onBlur={() => setEditingField(null)}
                  autoFocus
                  className="canvas-inline-textarea bio-textarea"
                />
              ) : (
                <p onClick={() => setEditingField('bio')} className="ca-bio-text">
                  {bio || 'Click here to write executive profile, professional summary, or consulting services offered...'}
                  <span className="edit-pill-hint">Click to edit</span>
                </p>
              )}
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="editable-container location-editable">
                <span onClick={() => setEditingField('location')} style={{ color: 'var(--gold)', fontSize: '11px', fontWeight: 600 }}>
                  📍 OFFICE: {location || 'OFFLINE'}
                </span>
              </div>
              <div className="editable-container email-editable">
                <span onClick={() => setEditingField('email')} style={{ color: 'var(--navy)', fontSize: '11px', fontWeight: 600 }}>
                  ✉ SECURE: {email || 'NO_MAIL'}
                </span>
              </div>
            </div>
          </div>

          <div 
            className="editable-container avatar-editable" 
            onClick={triggerAvatarUpload}
            title="Click to Upload"
          >
            <div className="ca-avatar-frame">
              {profileImage ? (
                <img src={profileImage} alt="Avatar" className="minami-canvas-avatar-img" />
              ) : (
                <div className="avatar-placeholder-minami" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--offwhite)' }}>
                  <span className="avatar-initials-minami" style={{ color: 'var(--navy)', fontSize: '2.5rem' }}>{getInitials(name)}</span>
                </div>
              )}
              <div className="avatar-edit-overlay">
                <Camera size={18} />
                <span>Upload</span>
              </div>
            </div>
            {uploadingImage && <div className="avatar-uploading-spinner"></div>}
          </div>
        </div>

        {/* 3. SKILLS SECTION */}
        <div className="ca-skills-section">
          <div className="skills-section-header" style={{ marginBottom: '15px' }}>
            <span style={{ fontFamily: 'Playfair Display', fontSize: '12px', fontWeight: 700, color: 'var(--navy)', textTransform: 'uppercase' }}>FIRM ADVISORY SPECIALTIES</span>
            {addingCategory ? (
              <div className="inline-add-category-box" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="text"
                  placeholder="e.g. Audit & Assurance"
                  value={newCategoryVal}
                  onChange={(e) => setNewCategoryVal(e.target.value)}
                  style={{ 
                    padding: '4px 10px', 
                    borderRadius: '4px', 
                    border: '1px solid var(--gold2)', 
                    background: 'rgba(255,255,255,0.9)', 
                    color: 'var(--navy)', 
                    fontFamily: 'Nunito Sans, sans-serif',
                    fontSize: '12px',
                    width: '180px'
                  }}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      submitNewCategory();
                    }
                  }}
                />
                <button 
                  type="button" 
                  onClick={submitNewCategory}
                  style={{ 
                    padding: '4px 10px', 
                    background: 'var(--navy)', 
                    color: '#ffffff', 
                    border: 'none', 
                    borderRadius: '4px', 
                    fontSize: '11px', 
                    fontWeight: 'bold',
                    fontFamily: 'Nunito Sans, sans-serif',
                    cursor: 'pointer' 
                  }}
                >
                  Save
                </button>
                <button 
                  type="button" 
                  onClick={() => { setAddingCategory(false); setNewCategoryVal(''); }}
                  style={{ 
                    padding: '4px 10px', 
                    background: 'rgba(0,0,0,0.1)', 
                    color: 'var(--navy)', 
                    border: 'none', 
                    borderRadius: '4px', 
                    fontSize: '11px', 
                    fontFamily: 'Nunito Sans, sans-serif',
                    cursor: 'pointer' 
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" onClick={handleAddNewSkillCategory} className="btn-add-category-canvas" style={{ background: 'transparent', border: '1px solid var(--gold2)', color: 'var(--navy)' }}>
                + Add Specialty Area
              </button>
            )}
          </div>

          <div className="canvas-skills-grid">
            {Object.keys(skills).filter(k => !k.startsWith('_')).length > 0 ? (
              Object.keys(skills).filter(k => !k.startsWith('_')).map((catKey) => (
                <div key={catKey} className="ca-skill-card">
                  <div className="skill-card-header">
                    <span className="ca-skill-title">{catKey.toUpperCase().replace(/-/g, ' ')}</span>
                    <button type="button" onClick={() => handleDeleteSkillCategory(catKey)} className="btn-delete-skill-cat">
                      <X size={12} />
                    </button>
                  </div>
                  <div className="skill-tags-group">
                    {(skills[catKey] || []).map((tag, i) => (
                      <span key={i} className="skill-pill-editable" style={{ background: 'rgba(201, 168, 76, 0.08)', color: 'var(--gold)', border: '1px solid rgba(201, 168, 76, 0.3)' }}>
                        <span>{tag}</span>
                        <button type="button" onClick={() => handleRemoveSkillTag(catKey, i)} className="remove-tag-btn" style={{ color: '#ef4444' }}>&times;</button>
                      </span>
                    ))}
                    <button type="button" onClick={() => handleAddSkillTag(catKey)} className="btn-add-pill-canvas" style={{ color: 'var(--navy)', borderColor: 'var(--border)' }}>+ Add Tag</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-skills-placeholder" onClick={handleAddNewSkillCategory}>
                <span>No specialty skills added. Click to add firm advisory areas!</span>
              </div>
            )}
          </div>
        </div>

        {/* 4. PROJECTS SECTION */}
        <div className="ca-projects-section">
          <div className="projects-section-header" style={{ marginBottom: '15px' }}>
            <span style={{ fontFamily: 'Playfair Display', fontSize: '12px', fontWeight: 700, color: 'var(--navy)', textTransform: 'uppercase' }}>CLIENT CASE STUDIES &amp; SHOWCASE</span>
            <button type="button" onClick={handleOpenAddProject} className="btn-add-project-canvas" style={{ background: 'var(--navy)', color: '#fff' }}>
              + Add Case Study
            </button>
          </div>

          <div className="canvas-projects-grid">
            {projects.map((proj) => (
              <div key={proj._id} className="ca-proj-card">
                <div className="proj-card-image-box" style={{ height: '120px' }} onClick={() => handleOpenEditProject(proj)}>
                  {proj.image ? (
                    <img src={proj.image} alt={proj.title} className="proj-canvas-img" />
                  ) : (
                    <div className="proj-canvas-placeholder-img" style={{ background: 'var(--offwhite)' }}>
                      <Briefcase size={20} style={{ color: 'var(--gold)' }} />
                      <span>CASE FILE</span>
                    </div>
                  )}
                  <div className="proj-hover-edit-trigger">
                    <Edit size={12} />
                    <span>View File</span>
                  </div>
                </div>
                <div className="ca-proj-title" onClick={() => handleOpenEditProject(proj)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span>{proj.title}</span>
                  <button type="button" onClick={() => handleDeleteProject(proj._id)} className="btn-delete-proj-canvas" style={{ background: 'transparent', border: 'none', color: '#ef4444' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
                <p style={{ fontSize: '12px', color: '#4b5563', margin: '8px 0', lineHeight: '1.6' }} onClick={() => handleOpenEditProject(proj)}>
                  {proj.description ? (proj.description.length > 70 ? `${proj.description.slice(0, 70)}...` : proj.description) : 'Click to write case details...'}
                </p>
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {(proj.techStack || []).slice(0, 3).map((t, i) => (
                    <span key={i} className="tech-badge" style={{ background: 'var(--offwhite)', color: 'var(--muted)', border: '1px solid var(--border)' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4.1 CORPORATE SELECTED ENGAGEMENTS SECTION */}
        <div className="ca-engagements-section" style={{ padding: '50px 30px', background: '#ffffff', borderTop: '1px solid var(--border)' }}>
          <style>{`
            .ca-section-header-title {
              font-family: var(--font-title);
              font-size: 22px;
              color: var(--navy);
              margin-bottom: 30px;
              display: flex;
              align-items: center;
              gap: 10px;
            }
            .ca-section-header-title span {
              color: var(--gold);
              font-size: 14px;
              font-style: italic;
              font-family: var(--font-body);
            }
            .ca-engagements-table {
              width: 100%;
              border-collapse: collapse;
            }
            .ca-engagement-row {
              border-top: 1px solid var(--border);
              border-bottom: 1px solid var(--border);
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 20px 10px;
              transition: background 0.2s;
            }
            .ca-engagement-row:hover {
              background: var(--offwhite);
            }
            .ca-eng-num {
              font-family: var(--font-title);
              font-size: 14px;
              color: var(--gold);
              width: 40px;
              cursor: pointer;
            }
            .ca-eng-title {
              font-family: var(--font-body);
              font-size: 14px;
              color: var(--text);
              flex-grow: 1;
              margin-right: 20px;
              cursor: pointer;
            }
            .ca-eng-pill {
              border: 1px solid var(--gold);
              color: var(--gold);
              font-size: 10px;
              font-weight: 700;
              padding: 4px 10px;
              letter-spacing: 0.05em;
              text-transform: uppercase;
              margin-right: 30px;
              cursor: pointer;
            }
            .ca-eng-year {
              font-family: var(--font-body);
              font-size: 13px;
              color: var(--muted);
              width: 50px;
              text-align: right;
              cursor: pointer;
            }
          `}</style>

          <h2 className="ca-section-header-title">
            <span>03</span> Selected Engagements
          </h2>

          <div className="ca-engagements-table">
            {corporateEngagements.map((eng, idx) => (
              <div className="ca-engagement-row" key={idx}>
                <div className="editable-container">
                  {editingCorporateEngagement?.index === idx && editingCorporateEngagement?.field === 'num' ? (
                    <input 
                      type="text"
                      value={eng.num}
                      onChange={(e) => handleUpdateCorporateEngagement(idx, 'num', e.target.value)}
                      onBlur={() => setEditingCorporateEngagement(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ width: '40px', color: 'var(--gold)' }}
                    />
                  ) : (
                    <span className="ca-eng-num" onClick={() => setEditingCorporateEngagement({ index: idx, field: 'num' })}>
                      {eng.num}
                    </span>
                  )}
                </div>

                <div className="editable-container" style={{ flexGrow: 1 }}>
                  {editingCorporateEngagement?.index === idx && editingCorporateEngagement?.field === 'title' ? (
                    <input 
                      type="text"
                      value={eng.title}
                      onChange={(e) => handleUpdateCorporateEngagement(idx, 'title', e.target.value)}
                      onBlur={() => setEditingCorporateEngagement(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ width: '90%', color: 'var(--text)' }}
                    />
                  ) : (
                    <span className="ca-eng-title" onClick={() => setEditingCorporateEngagement({ index: idx, field: 'title' })}>
                      {eng.title}
                    </span>
                  )}
                </div>

                <div className="editable-container">
                  {editingCorporateEngagement?.index === idx && editingCorporateEngagement?.field === 'type' ? (
                    <input 
                      type="text"
                      value={eng.type}
                      onChange={(e) => handleUpdateCorporateEngagement(idx, 'type', e.target.value)}
                      onBlur={() => setEditingCorporateEngagement(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ width: '80px', color: 'var(--gold)', textTransform: 'uppercase' }}
                    />
                  ) : (
                    <span className="ca-eng-pill" onClick={() => setEditingCorporateEngagement({ index: idx, field: 'type' })}>
                      {eng.type}
                    </span>
                  )}
                </div>

                <div className="editable-container">
                  {editingCorporateEngagement?.index === idx && editingCorporateEngagement?.field === 'year' ? (
                    <input 
                      type="text"
                      value={eng.year}
                      onChange={(e) => handleUpdateCorporateEngagement(idx, 'year', e.target.value)}
                      onBlur={() => setEditingCorporateEngagement(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ width: '50px', textAlign: 'right' }}
                    />
                  ) : (
                    <span className="ca-eng-year" onClick={() => setEditingCorporateEngagement({ index: idx, field: 'year' })}>
                      {eng.year}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4.2 CORPORATE STATS COUNTER BAR */}
        <div className="ca-verticals-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', background: '#0a1628', color: '#ffffff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <style>{`
            .ca-vertical-block {
              border-right: 1px solid rgba(255, 255, 255, 0.08);
              padding: 40px 20px;
              text-align: center;
              transition: background 0.3s;
            }
            .ca-vertical-block:last-child {
              border-right: none;
            }
            .ca-vertical-block:hover {
              background: rgba(255, 255, 255, 0.02);
            }
            .ca-vertical-name {
              font-family: var(--font-title);
              font-size: 32px;
              font-weight: 400;
              margin: 0 0 10px 0;
              color: var(--gold);
              cursor: pointer;
              letter-spacing: -0.02em;
            }
            .ca-vertical-sub {
              font-family: var(--font-body);
              font-size: 10px;
              font-weight: 700;
              color: #94a3b8;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              cursor: pointer;
            }
          `}</style>
          
          {corporateVerticals.map((vert, idx) => {
            return (
              <div className="ca-vertical-block" key={idx}>
                <div className="editable-container">
                  {editingCorporateVertical?.index === idx && editingCorporateVertical?.field === 'name' ? (
                    <input 
                      type="text"
                      value={vert.name}
                      onChange={(e) => handleUpdateCorporateVertical(idx, 'name', e.target.value)}
                      onBlur={() => setEditingCorporateVertical(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--gold)', textAlign: 'center', fontSize: '24px', fontFamily: 'var(--font-title)' }}
                    />
                  ) : (
                    <h4 className="ca-vertical-name" onClick={() => setEditingCorporateVertical({ index: idx, field: 'name' })}>
                      {vert.name}
                      <span className="edit-pill-hint">Edit Stat</span>
                    </h4>
                  )}
                </div>

                <div className="editable-container">
                  {editingCorporateVertical?.index === idx && editingCorporateVertical?.field === 'subtext' ? (
                    <input 
                      type="text"
                      value={vert.subtext}
                      onChange={(e) => handleUpdateCorporateVertical(idx, 'subtext', e.target.value)}
                      onBlur={() => setEditingCorporateVertical(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: '#94a3b8', textAlign: 'center', fontSize: '10px', textTransform: 'uppercase' }}
                    />
                  ) : (
                    <p className="ca-vertical-sub" onClick={() => setEditingCorporateVertical({ index: idx, field: 'subtext' })}>
                      {vert.subtext}
                      <span className="edit-pill-hint">Edit Label</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 4.3 CORPORATE GET IN TOUCH DECK */}
        <div className="ca-contact-section" style={{ padding: '60px 30px', background: 'var(--offwhite)', borderTop: '1px solid var(--border)' }}>
          <style>{`
            .ca-contact-grid {
              display: grid;
              grid-template-columns: 4fr 6fr;
              gap: 40px;
            }
            .ca-contact-left-title {
              font-family: var(--font-title);
              font-size: 32px;
              line-height: 1.2;
              color: var(--navy);
              margin-bottom: 15px;
            }
            .ca-contact-left-title em {
              color: var(--gold);
              font-style: italic;
            }
            .ca-consult-btn {
              background: var(--navy);
              color: #ffffff;
              font-family: 'Nunito Sans', sans-serif;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 0.1em;
              padding: 14px 28px;
              border: none;
              text-transform: uppercase;
              margin-top: 25px;
              transition: background 0.3s;
              cursor: pointer;
            }
            .ca-consult-btn:hover {
              background: var(--navy2);
            }
            .ca-contact-cards-stack {
              display: flex;
              flex-direction: column;
              gap: 15px;
            }
            .ca-contact-info-card {
              background: #ffffff;
              border: 1px solid var(--border);
              padding: 18px 24px;
              display: flex;
              flex-direction: column;
              transition: all 0.3s;
            }
            .ca-contact-info-card:hover {
              border-color: var(--gold2);
              box-shadow: 0 4px 12px rgba(0,0,0,0.03);
            }
            .ca-contact-card-label {
              font-family: 'Nunito Sans', sans-serif;
              font-size: 11px;
              font-weight: 700;
              color: var(--gold);
              text-transform: uppercase;
              margin-bottom: 6px;
              letter-spacing: 0.05em;
            }
            .ca-contact-card-detail {
              font-family: 'Nunito Sans', sans-serif;
              font-size: 13px;
              color: var(--text);
              font-weight: 600;
            }
          `}</style>

          <div className="ca-contact-grid">
            <div>
              <h2 className="ca-section-header-title" style={{ marginBottom: '15px' }}>
                <span>04</span> Get in Touch
              </h2>
              <h3 className="ca-contact-left-title">Let's discuss <br /><em>your requirements.</em></h3>
              <p style={{ fontFamily: 'Nunito Sans', color: 'var(--muted)', fontSize: '13px', lineHeight: '1.6' }}>
                Consultations available for audit, tax, GST, corporate, and advisory matters. Serving clients across Gujarat and pan-India.
              </p>
              <button type="button" className="ca-consult-btn">SCHEDULE A CONSULTATION ↗</button>
            </div>

            <div className="ca-contact-cards-stack">
              <div className="ca-contact-info-card">
                <span className="ca-contact-card-label">📞 Phone</span>
                <div className="editable-container">
                  {editingCorporateContactCard === 'phone' ? (
                    <input 
                      type="text"
                      value={corporateContactCards.phone}
                      onChange={(e) => handleUpdateCorporateContactCard('phone', e.target.value)}
                      onBlur={() => setEditingCorporateContactCard(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--text)', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="ca-contact-card-detail" onClick={() => setEditingCorporateContactCard('phone')}>
                      {corporateContactCards.phone}
                      <span className="edit-pill-hint">Edit Phone</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="ca-contact-info-card">
                <span className="ca-contact-card-label">✉ Email</span>
                <div className="editable-container">
                  {editingCorporateContactCard === 'email' ? (
                    <input 
                      type="text"
                      value={corporateContactCards.email}
                      onChange={(e) => handleUpdateCorporateContactCard('email', e.target.value)}
                      onBlur={() => setEditingCorporateContactCard(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--text)', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="ca-contact-card-detail" onClick={() => setEditingCorporateContactCard('email')}>
                      {corporateContactCards.email}
                      <span className="edit-pill-hint">Edit Email</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="ca-contact-info-card">
                <span className="ca-contact-card-label">🏢 Office Location</span>
                <div className="editable-container">
                  {editingCorporateContactCard === 'office' ? (
                    <textarea 
                      value={corporateContactCards.office}
                      onChange={(e) => handleUpdateCorporateContactCard('office', e.target.value)}
                      onBlur={() => setEditingCorporateContactCard(null)}
                      autoFocus
                      className="canvas-inline-textarea"
                      style={{ color: 'var(--text)', fontSize: '12px' }}
                      rows={2}
                    />
                  ) : (
                    <div className="ca-contact-card-detail" onClick={() => setEditingCorporateContactCard('office')}>
                      {corporateContactCards.office}
                      <span className="edit-pill-hint">Edit Office Address</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="ca-contact-info-card">
                <span className="ca-contact-card-label">🕒 Operating Hours</span>
                <div className="editable-container">
                  {editingCorporateContactCard === 'hours' ? (
                    <input 
                      type="text"
                      value={corporateContactCards.hours}
                      onChange={(e) => handleUpdateCorporateContactCard('hours', e.target.value)}
                      onBlur={() => setEditingCorporateContactCard(null)}
                      autoFocus
                      className="canvas-inline-input"
                      style={{ color: 'var(--text)', fontSize: '12px' }}
                    />
                  ) : (
                    <div className="ca-contact-card-detail" onClick={() => setEditingCorporateContactCard('hours')}>
                      {corporateContactCards.hours}
                      <span className="edit-pill-hint">Edit Hours</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. FOOTER */}
        <div className="footer-ca">
          <style>{`
            .footer-ca {
              background: var(--navy);
              padding: 20px 30px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              color: #94a3b8;
              font-size: 12px;
              border-top: 1px solid var(--gold2);
              margin-top: 50px;
            }
            .footer-left-ca strong {
              color: #ffffff;
            }
          `}</style>
          <span className="footer-left-ca">
            <strong>{name || 'Sharma & Associates'}</strong> · Chartered Accountants · Est. 1998
          </span>
          <span className="footer-right-ca">ICAI · MCA · GSTN Registered · {location || 'Ahmedabad'}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="visual-builder-page">
      
      {/* 1. GLASSMORPHIC TOP ACTION HEADER BAR */}
      <header className="visual-builder-header">
        <div className="header-info">
          <div className="header-badge">
            <Sparkles size={14} />
            <span>{isEditing ? "Interactive Editor Mode" : "Template Selection Studio"}</span>
          </div>
          <h1 className="header-title">
            {isEditing ? "Live Portfolio Sandbox Builder" : "Design Your Personal Showcase"}
          </h1>
          <p className="header-subtitle">
            {isEditing ? (
              <>Hover over and <strong>click directly on any box or text block</strong> in the interactive preview to edit it instantly!</>
            ) : (
              <>Choose a curated template family below to manifest your professional portfolio website.</>
            )}
          </p>
        </div>
        <div className="header-actions">
          {isEditing && (
            <button 
              onClick={() => setIsEditing(false)} 
              className="btn-preview-link"
              style={{ border: '1px solid rgba(201, 168, 76, 0.4)', color: '#C9A84C' }}
            >
              <span>← Back to Template Selection</span>
            </button>
          )}
          <Link to={`/${username}`} target="_blank" className="btn-preview-link">
            <Eye size={16} />
            <span>View Live Site</span>
          </Link>
          {isEditing && (
            <button 
              onClick={handlePublishPortfolio} 
              disabled={saving} 
              className="btn-publish-site"
            >
              {saving ? (
                <>
                  <div className="spinner-mini"></div>
                  <span>Publishing...</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>Publish Live Site</span>
                </>
              )}
            </button>
          )}
        </div>
      </header>

      {/* STATUS SYSTEM */}
      {success && (
        <div className="builder-alert alert-success">
          <CheckCircle size={18} />
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="builder-alert alert-error">
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* CONDITIONAL RENDER: TEMPLATE SELECTION LANDING VS WYSIWYG CANVAS */}
      {!isEditing ? (
        <div className="template-hub-container">
          <style>{`
            .template-hub-container {
              max-width: 960px;
              margin: 0 auto;
              width: 100%;
              display: flex;
              flex-direction: column;
              gap: 24px;
              margin-top: 10px;
              min-height: 70vh;
              animation: fadeIn 0.4s ease-out;
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .template-hub-right {
              display: flex;
              flex-direction: column;
              gap: 20px;
              width: 100%;
            }
            .category-card {
              background: var(--bg-card);
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
              border: 1px solid var(--border-color);
              border-radius: 20px;
              padding: 32px;
              cursor: pointer;
              transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
              position: relative;
              overflow: hidden;
              box-shadow: var(--shadow-neon);
            }
            .category-card:hover {
              transform: translateY(-2px);
              border-color: rgba(79, 70, 229, 0.25);
              box-shadow: var(--shadow-neon-lg);
              background: var(--bg-card-hover);
            }
            .category-card.active {
              border-color: var(--color-primary);
              background: rgba(79, 70, 229, 0.04);
              box-shadow: var(--shadow-neon-lg);
            }
            .category-card-header {
              display: flex;
              align-items: center;
              gap: 16px;
              margin-bottom: 12px;
            }
            .category-card-icon {
              font-size: 26px;
              width: 48px;
              height: 48px;
              border-radius: 12px;
              background: rgba(0, 0, 0, 0.02);
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all 0.2s ease;
            }
            .category-card.active .category-card-icon {
              background: rgba(79, 70, 229, 0.08);
              color: var(--color-primary);
            }
            .category-card-title {
              font-size: 20px;
              font-weight: 800;
              color: var(--color-text);
            }
            .category-card-desc {
              font-size: 14px;
              color: var(--color-text-muted);
              line-height: 1.6;
              margin: 0;
            }
            
            /* Expandable layout grid */
            .subtemplates-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
              gap: 16px;
              margin-top: 24px;
              padding: 24px;
              background: rgba(0, 0, 0, 0.015);
              border: 1px solid var(--border-color);
              border-radius: 16px;
              animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            @keyframes slideDown {
              from { opacity: 0; transform: translateY(-10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .subtemplate-card {
              background: var(--bg-card);
              border: 1px solid var(--border-color);
              border-radius: 12px;
              padding: 20px;
              text-align: center;
              cursor: pointer;
              transition: all 0.2s ease;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              min-height: 130px;
            }
            .subtemplate-card:hover {
              border-color: var(--color-primary);
              transform: translateY(-2px);
              background: var(--bg-card-hover);
              box-shadow: var(--shadow-neon);
            }
            .subtemplate-name {
              font-size: 14.5px;
              font-weight: 700;
              color: var(--color-text);
              margin-bottom: 14px;
            }
            .subtemplate-select-btn {
              background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
              color: #ffffff;
              border: none;
              padding: 8px 12px;
              border-radius: 8px;
              font-size: 11px;
              font-weight: 800;
              text-transform: uppercase;
              letter-spacing: 0.04em;
              cursor: pointer;
              transition: all 0.15s ease;
              width: 100%;
            }
            .subtemplate-select-btn:hover {
              opacity: 0.95;
              transform: translateY(-1px);
            }
            .subtemplate-card.locked {
              border: 1px dashed rgba(251, 191, 36, 0.4);
              background: rgba(251, 191, 36, 0.02);
              position: relative;
            }
            .subtemplate-card.locked:hover {
              border-color: #fbbf24;
              box-shadow: 0 0 15px rgba(251, 191, 36, 0.15);
            }
            .subtemplate-select-btn.locked-btn {
              background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%);
              color: #0f172a;
              box-shadow: 0 4px 10px rgba(251, 191, 36, 0.15);
            }
          `}</style>

          <div className="template-hub-right">
            {/* SWEET BANNER TO SELECT A THEME */}
            <div style={{
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px dashed rgba(99, 102, 241, 0.3)',
              borderRadius: '16px',
              padding: '20px 24px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              color: '#a5b4fc',
              fontSize: '14.5px',
              fontWeight: 600,
              boxShadow: '0 8px 32px rgba(99, 102, 241, 0.03)',
              marginBottom: '4px'
            }}>
              <Sparkles size={18} style={{ color: '#818cf8', flexShrink: 0 }} />
              <span>Please select a template series below, click <strong>"Select &amp; Edit"</strong>, and customize your portfolio to proceed!</span>
            </div>

            {/* Minimalist */}
            <div 
              className={`category-card ${activeCategory === 'minimalist' ? 'active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === 'minimalist' ? '' : 'minimalist')}
            >
              <div className="category-card-header">
                <span className="category-card-icon">🍀</span>
                <h3 className="category-card-title">Minimalist Series</h3>
              </div>
              <p className="category-card-desc">
                Stark, clean layout design with large expressive headers, minimal outlines, and ample whitespace. Craft a premium editorial statement.
              </p>
              {activeCategory === 'minimalist' && (
                <div className="subtemplates-grid" onClick={(e) => e.stopPropagation()}>
                  {[
                    { key: 'minimal-apple', name: 'Apple Editorial' },
                    { key: 'minimal-vercel', name: 'Vercel Stark' },
                    { key: 'minimal-linear', name: 'Linear Soft' },
                    { key: 'minimal-notion', name: 'Notion Document' },
                    { key: 'minimal-monochrome', name: 'Monochrome Strict' }
                  ].map(tmpl => {
                    const isLocked = lockedTemplates.includes(tmpl.key) && !user?.isPremium;
                    return (
                      <div className={`subtemplate-card ${isLocked ? 'locked' : ''}`} key={tmpl.key} onClick={() => handleTemplateSelection(tmpl.key)}>
                        <div className="subtemplate-name" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                          <span>{tmpl.name}</span>
                          {isLocked && <Lock size={12} style={{ color: '#fbbf24' }} />}
                        </div>
                        <button className={`subtemplate-select-btn ${isLocked ? 'locked-btn' : ''}`}>
                          {isLocked ? 'Unlock Premium' : 'Select & Edit'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cyberpunk */}
            <div 
              className={`category-card ${activeCategory === 'cyberpunk' ? 'active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === 'cyberpunk' ? '' : 'cyberpunk')}
            >
              <div className="category-card-header">
                <span className="category-card-icon">⚡</span>
                <h3 className="category-card-title">Cyberpunk Glow</h3>
              </div>
              <p className="category-card-desc">
                Uncompromising dark hacker theme boasting glowing cyan neon framing, terminal monospace inputs, and dynamic interactive chronologies.
              </p>
              {activeCategory === 'cyberpunk' && (
                <div className="subtemplates-grid" onClick={(e) => e.stopPropagation()}>
                  {[
                    { key: 'cyberpunk-neon', name: 'Neon Grid Console' },
                    { key: 'cyberpunk-terminal', name: 'Hacker Terminal' },
                    { key: 'cyberpunk-matrix', name: 'Matrix Falling Code' },
                    { key: 'cyberpunk-red-hacker', name: 'Breach Red Hacker' },
                    { key: 'cyberpunk-digital-grid', name: 'Digital Perspective' }
                  ].map(tmpl => {
                    const isLocked = lockedTemplates.includes(tmpl.key) && !user?.isPremium;
                    return (
                      <div className={`subtemplate-card ${isLocked ? 'locked' : ''}`} key={tmpl.key} onClick={() => handleTemplateSelection(tmpl.key)}>
                        <div className="subtemplate-name" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                          <span>{tmpl.name}</span>
                          {isLocked && <Lock size={12} style={{ color: '#fbbf24' }} />}
                        </div>
                        <button className={`subtemplate-select-btn ${isLocked ? 'locked-btn' : ''}`}>
                          {isLocked ? 'Unlock Premium' : 'Select & Edit'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Corporate */}
            <div 
              className={`category-card ${activeCategory === 'corporate' ? 'active' : ''}`}
              onClick={() => setActiveCategory(activeCategory === 'corporate' ? '' : 'corporate')}
            >
              <div className="category-card-header">
                <span className="category-card-icon">🏛️</span>
                <h3 className="category-card-title">Corporate &amp; Executive</h3>
              </div>
              <p className="category-card-desc">
                High-end business layouts styled with elegant serif typography, executive navy blue tones, thin corporate grids, and clean gold accenting.
              </p>
              {activeCategory === 'corporate' && (
                <div className="subtemplates-grid" onClick={(e) => e.stopPropagation()}>
                  {[
                    { key: 'corporate-ca', name: 'White & Gold CA' },
                    { key: 'corporate-saas', name: 'Corporate SaaS Elite' },
                    { key: 'corporate-saas-founder', name: 'SaaS Founder Indigo' },
                    { key: 'corporate-enterprise', name: 'Enterprise Cobalt' },
                    { key: 'corporate-linkedin', name: 'LinkedIn Inspired' }
                  ].map(tmpl => {
                    const isLocked = lockedTemplates.includes(tmpl.key) && !user?.isPremium;
                    return (
                      <div className={`subtemplate-card ${isLocked ? 'locked' : ''}`} key={tmpl.key} onClick={() => handleTemplateSelection(tmpl.key)}>
                        <div className="subtemplate-name" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                          <span>{tmpl.name}</span>
                          {isLocked && <Lock size={12} style={{ color: '#fbbf24' }} />}
                        </div>
                        <button className={`subtemplate-select-btn ${isLocked ? 'locked-btn' : ''}`}>
                          {isLocked ? 'Unlock Premium' : 'Select & Edit'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* 2. FULL-WIDTH INTERACTIVE PORTFOLIO CANVAS */
        <div className="visual-builder-body" style={{ gridTemplateColumns: '1fr' }}>

          {/* ========================================================
              RIGHT SIDE LIVE INTERACTIVE CANVAS: WYSIWYG PORTFOLIO SCREEN
              ======================================================== */}
          <main className={`builder-preview-workspace theme-${activeCategory}`}>
            
            <div className="canvas-header-indicator">
              <div className="glow-dot"></div>
              <span>LIVE INTERACTIVE PREVIEW: <strong>{selectedTemplate} layout</strong></span>
            </div>

            <div className="canvas-sheet" style={{ background: 'transparent', padding: 0, border: 'none' }}>
              {activeCategory === 'minimalist' && renderMinimalistCanvas()}
              {activeCategory === 'cyberpunk' && renderCyberpunkCanvas()}
              {activeCategory === 'corporate' && renderCorporateCanvas()}
            </div>
          </main>
        </div>
      )}

      {/* ========================================================
          3. GLOWING DYNAMIC GLASSMORPHIC IN-PLACE PROJECT EDITOR DRAWER
          ======================================================== */}
      {projectEditorOpen && (
        <div className="builder-popup-overlay">
          <form onSubmit={handleSaveProject} className="builder-popup-card">
            
            <div className="popup-header">
              <h3 className="popup-title">
                {editingProject ? '✏️ Edit Showcase Project' : '✨ Configure New Portfolio Project'}
              </h3>
              <button 
                type="button" 
                onClick={() => setProjectEditorOpen(false)} 
                className="btn-close-popup"
              >
                <X size={18} />
              </button>
            </div>

            <div className="popup-body">
              
              {/* Image Screenshot Input */}
              <div className="popup-form-group">
                <label className="popup-label">Project Screenshot Image</label>
                {projImg ? (
                  <div className="popup-img-preview-box">
                    <img src={projImg} alt="Preview screenshot" className="popup-preview-img" />
                    <button type="button" onClick={() => setProjImg('')} className="btn-remove-preview-img">
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  <div 
                    className="popup-upload-dropzone"
                    onClick={() => projectImgInputRef.current && projectImgInputRef.current.click()}
                  >
                    <Upload size={24} />
                    <span>Click to upload project thumbnail screenshot (5MB max)</span>
                    <input 
                      type="file" 
                      ref={projectImgInputRef}
                      onChange={handleProjImageUpload}
                      accept="image/*"
                      style={{ display: 'none' }}
                    />
                  </div>
                )}
              </div>

              {/* Title & Tech stack */}
              <div className="popup-grid">
                <div className="popup-form-group">
                  <label className="popup-label" htmlFor="popup-title">Project Title</label>
                  <input 
                    id="popup-title"
                    type="text" 
                    value={projTitle} 
                    onChange={(e) => setProjTitle(e.target.value)} 
                    placeholder="e.g. Finance Ledger App"
                    required
                    className="popup-input"
                  />
                </div>

                <div className="popup-form-group">
                  <label className="popup-label" htmlFor="popup-tech">Tech Stack (comma-separated)</label>
                  <input 
                    id="popup-tech"
                    type="text" 
                    value={projTech} 
                    onChange={(e) => setProjTech(e.target.value)} 
                    placeholder="React, MongoDB, TaxCalculators"
                    className="popup-input"
                  />
                </div>
              </div>

              {/* Live & Code URLs */}
              <div className="popup-grid">
                <div className="popup-form-group">
                  <label className="popup-label" htmlFor="popup-git">GitHub Repository URL</label>
                  <input 
                    id="popup-git"
                    type="text" 
                    value={projGit} 
                    onChange={(e) => setProjGit(e.target.value)} 
                    placeholder="https://github.com/user/project"
                    className="popup-input"
                  />
                </div>

                <div className="popup-form-group">
                  <label className="popup-label" htmlFor="popup-live">Live Demo Link</label>
                  <input 
                    id="popup-live"
                    type="text" 
                    value={projLive} 
                    onChange={(e) => setProjLive(e.target.value)} 
                    placeholder="https://myledgers.com"
                    className="popup-input"
                  />
                </div>
              </div>

              {/* Project Description */}
              <div className="popup-form-group">
                <label className="popup-label" htmlFor="popup-desc">Detailed Project Description</label>
                <textarea 
                  id="popup-desc"
                  value={projDesc} 
                  onChange={(e) => setProjDesc(e.target.value)} 
                  placeholder="Describe your design choices, frameworks built, and operational telemetry..."
                  required
                  rows={4}
                  className="popup-textarea"
                />
              </div>

            </div>

            <div className="popup-footer">
              <button 
                type="button" 
                onClick={() => setProjectEditorOpen(false)} 
                className="btn-popup-cancel"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={projectSaving}
                className="btn-popup-save"
              >
                {projectSaving ? 'Saving...' : 'Apply Showcase Changes'}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* PREMIUM OVERLAY MODAL */}
      {showPremiumModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          animation: 'fadeIn 0.25s ease-out'
        }}>
          <div style={{
            background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
            border: '2px solid rgba(251, 191, 36, 0.45)',
            boxShadow: '0 25px 50px -12px rgba(251, 191, 36, 0.25)',
            borderRadius: '24px',
            maxWidth: '460px',
            width: '100%',
            padding: '36px',
            position: 'relative',
            color: '#f8fafc',
            textAlign: 'center',
            fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
          }}>
            {/* Close Button */}
            <button 
              onClick={() => {
                setShowPremiumModal(false);
                setPremiumSuccess(false);
              }}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: 'none',
                color: '#94a3b8',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <X size={16} />
            </button>

            {!premiumSuccess ? (
              <div>
                {/* Premium Header Icon */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2) 0%, rgba(217, 119, 6, 0.2) 100%)',
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px auto',
                  border: '1px solid rgba(251, 191, 36, 0.4)'
                }}>
                  <Sparkles size={32} style={{ color: '#fbbf24' }} />
                </div>

                <h3 style={{
                  fontSize: '22px',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  marginBottom: '8px',
                  background: 'linear-gradient(135deg, #fff 30%, #fbbf24 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  Unlock Premium Theme
                </h3>

                <p style={{
                  fontSize: '14px',
                  color: '#94a3b8',
                  lineHeight: '1.5',
                  marginBottom: '24px'
                }}>
                  You clicked a Premium design template (<strong>{selectedLockedTheme.split('-').map(w => w.toUpperCase()).join(' ')}</strong>). Buy our subscription now to access all templates, custom colors, and priority features!
                </p>

                {/* Pricing / Plan Details */}
                <div style={{
                  background: 'rgba(251, 191, 36, 0.06)',
                  border: '1px solid rgba(251, 191, 36, 0.2)',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  marginBottom: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'left'
                }}>
                  <div>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: '#fbbf24', fontWeight: 800, letterSpacing: '0.05em', display: 'block' }}>
                      Subscription Plan
                    </span>
                    <strong style={{ fontSize: '15px', color: '#f8fafc' }}>Netflix Cloud Access</strong>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '20px', fontWeight: 900, color: '#fbbf24' }}>₹499</span>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>/ month</span>
                  </div>
                </div>

                 {/* Payment Method Selector Tab */}
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '20px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  padding: '4px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    style={{
                      flex: 1,
                      background: paymentMethod === 'upi' ? 'rgba(251, 191, 36, 0.15)' : 'transparent',
                      border: 'none',
                      color: paymentMethod === 'upi' ? '#fbbf24' : '#94a3b8',
                      padding: '10px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>⚡ UPI (Online)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    style={{
                      flex: 1,
                      background: paymentMethod === 'card' ? 'rgba(251, 191, 36, 0.15)' : 'transparent',
                      border: 'none',
                      color: paymentMethod === 'card' ? '#fbbf24' : '#94a3b8',
                      padding: '10px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>💳 Debit / Credit Card</span>
                  </button>
                </div>

                {/* Simulated payment inputs */}
                {paymentMethod === 'upi' ? (
                  <div style={{ textAlign: 'left', marginBottom: '24px' }}>
                    <label style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>UPI ID (Simulated)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. preyansh@ybl or user@paytm" 
                      defaultValue="preyansh@icici"
                      style={{
                        width: '100%',
                        background: '#0f172a',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        color: '#f8fafc',
                        fontSize: '14px',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                      }} 
                    />
                  </div>
                ) : (
                  <div style={{ textAlign: 'left', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>Cardholder Name</label>
                      <input 
                        type="text" 
                        placeholder="Preyansh Patel" 
                        defaultValue="Preyansh Patel"
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          color: '#f8fafc',
                          fontSize: '14px',
                          outline: 'none'
                        }} 
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>Card Number</label>
                      <input 
                        type="text" 
                        placeholder="4111 2222 3333 4444" 
                        defaultValue="4111 2222 3333 4444"
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '10px',
                          padding: '12px 14px',
                          color: '#f8fafc',
                          fontSize: '14px',
                          outline: 'none'
                        }} 
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>Expiry Date</label>
                        <input 
                          type="text" 
                          placeholder="MM/YY" 
                          defaultValue="12/28"
                          style={{
                            width: '100%',
                            background: '#0f172a',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '10px',
                            padding: '12px 14px',
                            color: '#f8fafc',
                            fontSize: '14px',
                            outline: 'none'
                          }} 
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>CVV / CVC</label>
                        <input 
                          type="password" 
                          placeholder="***" 
                          defaultValue="123"
                          style={{
                            width: '100%',
                            background: '#0f172a',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '10px',
                            padding: '12px 14px',
                            color: '#f8fafc',
                            fontSize: '14px',
                            outline: 'none'
                          }} 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Buy Premium Button */}
                <button
                  onClick={async () => {
                    setPremiumLoading(true);
                    try {
                      const res = await subscribePremium();
                      if (res.success) {
                        setPremiumSuccess(true);
                      } else {
                        alert(res.message || 'Payment simulation failed.');
                      }
                    } catch (err) {
                      console.error(err);
                    } finally {
                      setPremiumLoading(false);
                    }
                  }}
                  disabled={premiumLoading}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
                    color: '#0f172a',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '14px 24px',
                    fontSize: '15px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(251, 191, 36, 0.3)',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {premiumLoading ? (
                    'Processing Payment...'
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Buy Premium Subscription
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div style={{ padding: '20px 0' }}>
                <div style={{
                  background: 'rgba(34, 197, 94, 0.15)',
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px auto',
                  border: '2px solid #22c55e'
                }}>
                  <Check size={36} style={{ color: '#22c55e' }} />
                </div>

                <h3 style={{ fontSize: '24px', fontWeight: 900, marginBottom: '8px', color: '#22c55e' }}>
                  Subscription Activated!
                </h3>

                <p style={{ fontSize: '14.5px', color: '#94a3b8', lineHeight: '1.6', marginBottom: '32px' }}>
                  Your simulated payment was successful. All premium layouts, styles, and custom themes are now fully unlocked for your account!
                </p>

                <button
                  onClick={() => {
                    setShowPremiumModal(false);
                    setPremiumSuccess(false);
                    // Select and edit the selected template right away!
                    if (selectedLockedTheme) {
                      handleTemplateSelection(selectedLockedTheme);
                    }
                  }}
                  style={{
                    background: '#22c55e',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '12px 32px',
                    fontSize: '14.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(34, 197, 94, 0.25)',
                    transition: 'all 0.2s'
                  }}
                >
                  Start Editing
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default VisualBuilder;
