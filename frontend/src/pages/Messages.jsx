import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Trash2, Calendar, User, Inbox, AlertTriangle } from 'lucide-react';
import './ProjectsCMS.css'; // Reuse table and glass-card styles

const Messages = () => {
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const API_URL = 'http://localhost:5000/api/auth';

  const fetchMessages = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
      } else {
        setError(data.message || 'Failed to fetch messages');
      }
    } catch (err) {
      console.error('Error fetching messages:', err);
      setError('Failed to load messages from the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      const response = await fetch(`${API_URL}/messages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setSuccess('Message deleted successfully.');
        setMessages(messages.filter((msg) => msg._id !== id));
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to delete message.');
      }
    } catch (err) {
      console.error('Error deleting message:', err);
      setError('An error occurred while deleting the message.');
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '40px' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '8px' }}>
          📬 Client Inquiries & Messages
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
          Review contact form submissions submitted by visitors on your live portfolio.
        </p>
      </header>

      {error && (
        <div className="auth-error" style={{ marginBottom: '20px', padding: '12px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: '#10b981',
          padding: '12px 16px',
          borderRadius: '8px',
          fontSize: '14px',
          marginBottom: '20px'
        }}>
          {success}
        </div>
      )}

      {loading ? (
        <div className="loader-container" style={{ minHeight: '200px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="spinner"></div>
        </div>
      ) : messages.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg) => (
            <div 
              key={msg._id} 
              className="glass-card" 
              style={{ 
                padding: '24px', 
                borderRadius: '16px', 
                border: '1px solid var(--color-border)', 
                background: 'var(--color-card-bg)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative'
              }}
            >
              {/* Card Header Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(59, 130, 246, 0.1)',
                      color: '#3b82f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}>
                      {msg.name ? msg.name.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, color: 'var(--color-text-main)', fontSize: '16px' }}>{msg.name}</h4>
                      <a 
                        href={`mailto:${msg.email}`} 
                        style={{ fontSize: '13px', color: '#3b82f6', textDecoration: 'none', fontWeight: 500 }}
                      >
                        {msg.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                    <Calendar size={14} />
                    <span>{new Date(msg.createdAt).toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="btn btn-danger"
                    style={{ padding: '8px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                    title="Delete Message"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Message Content */}
              <div style={{
                background: 'var(--bg-input, rgba(15, 23, 42, 0.02))',
                border: '1px solid var(--color-border)',
                padding: '16px',
                borderRadius: '10px',
                fontSize: '14px',
                lineHeight: '1.6',
                color: 'var(--color-text-main)',
                whiteSpace: 'pre-wrap'
              }}>
                {msg.message}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div 
          className="glass-card" 
          style={{ 
            padding: '60px 20px', 
            textAlign: 'center', 
            borderStyle: 'dashed', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            gap: '16px' 
          }}
        >
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--bg-input, rgba(15, 23, 42, 0.05))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-text-muted)'
          }}>
            <Inbox size={32} />
          </div>
          <h3 style={{ fontWeight: 700, color: 'var(--color-text-main)' }}>Your Inbox is Empty</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '400px', margin: '0 auto' }}>
            When visitors submit the contact form on your portfolio website, their messages will show up here.
          </p>
        </div>
      )}
    </div>
  );
};

export default Messages;
