import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Calendar, ArrowRight } from 'lucide-react';
import './SnippetCard.css';

const SnippetCard = ({ snippet }) => {
  const { _id, title, description, code, language, tags, isPublic, user, createdAt } = snippet;

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getAuthorInitials = (author) => {
    if (!author || !author.name) return 'U';
    return author.name[0].toUpperCase();
  };

  return (
    <div className="glass-card snippet-card">
      <div className="snippet-card-header">
        <h3 className="snippet-card-title" title={title}>{title}</h3>
        <div className="snippet-card-meta">
          <span className="language-badge">{language}</span>
          <span className="visibility-indicator" title={isPublic ? 'Public' : 'Private'}>
            {isPublic ? <Eye size={14} /> : <EyeOff size={14} className="text-warning" />}
          </span>
        </div>
      </div>

      <p className="snippet-card-desc">{description || 'No description provided.'}</p>

      <div className="snippet-card-preview">
        <div className="snippet-card-preview-code">
          {code.substring(0, 150)}
          {code.length > 150 ? '...' : ''}
        </div>
        <div className="snippet-card-preview-fade"></div>
      </div>

      {tags && tags.length > 0 && (
        <div className="snippet-card-tags">
          {tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="tag-badge">
              #{tag}
            </span>
          ))}
          {tags.length > 3 && <span className="tag-badge">+{tags.length - 3}</span>}
        </div>
      )}

      <div className="snippet-card-footer">
        <div className="snippet-card-author">
          <div className="snippet-card-avatar">
            {getAuthorInitials(user)}
          </div>
          <span>{user?.name || 'Developer'}</span>
        </div>
        
        <Link to={`/snippets/${_id}`} className="snippet-card-btn">
          <span>View Details</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default SnippetCard;
