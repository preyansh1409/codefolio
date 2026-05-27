import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();

        if (data.success) {
          setUser(data);
        } else {
          // Token expired or invalid
          logout();
        }
      } catch (err) {
        console.error('Error loading user profile:', err);
        // Don't log out on network failure, just hold off
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        setUser({
          _id: data._id,
          name: data.name,
          email: data.email,
          username: data.username,
          bio: data.bio,
          avatar: data.avatar,
          profileImage: data.profileImage,
          resumeUrl: data.resumeUrl,
          tagline: data.tagline,
          location: data.location,
          skills: data.skills,
          selectedTemplate: data.selectedTemplate,
          corporateStats: data.corporateStats,
          corporateVerticals: data.corporateVerticals,
          contactInfo: data.contactInfo,
          isPremium: data.isPremium || false,
          premiumExpiresAt: data.premiumExpiresAt || null,
          views: data.views || 0,
        });
        return { success: true };
      } else {
        setError(data.message || 'Login failed');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setError('Network error, please try again.');
      return { success: false, message: 'Network error, please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password, username) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, username }),
      });
      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        setUser({
          _id: data._id,
          name: data.name,
          email: data.email,
          username: data.username,
          bio: data.bio,
          avatar: data.avatar,
          profileImage: data.profileImage,
          resumeUrl: data.resumeUrl,
          tagline: data.tagline,
          location: data.location,
          skills: data.skills,
          selectedTemplate: data.selectedTemplate,
          corporateStats: data.corporateStats,
          corporateVerticals: data.corporateVerticals,
          contactInfo: data.contactInfo,
          isPremium: data.isPremium || false,
          premiumExpiresAt: data.premiumExpiresAt || null,
          views: data.views || 0,
        });
        return { success: true };
      } else {
        setError(data.message || 'Registration failed');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setError('Network error, please try again.');
      return { success: false, message: 'Network error, please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });
      const data = await response.json();

      if (data.success) {
        setUser({
          _id: data._id,
          name: data.name,
          email: data.email,
          username: data.username,
          bio: data.bio,
          avatar: data.avatar,
          profileImage: data.profileImage,
          resumeUrl: data.resumeUrl,
          tagline: data.tagline,
          location: data.location,
          skills: data.skills,
          selectedTemplate: data.selectedTemplate,
          corporateStats: data.corporateStats,
          corporateVerticals: data.corporateVerticals,
          contactInfo: data.contactInfo,
          isPremium: data.isPremium || false,
          premiumExpiresAt: data.premiumExpiresAt || null,
          views: data.views || 0,
        });
        if (data.token) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
        }
        return { success: true };
      } else {
        setError(data.message || 'Update failed');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setError('Network error, please try again.');
      return { success: false, message: 'Network error, please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const subscribePremium = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/auth/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (data.success) {
        setUser(prev => prev ? {
          ...prev,
          isPremium: true,
          premiumExpiresAt: data.premiumExpiresAt,
        } : null);
        return { success: true, message: data.message };
      } else {
        setError(data.message || 'Subscription failed');
        return { success: false, message: data.message };
      }
    } catch (err) {
      setError('Network error, please try again.');
      return { success: false, message: 'Network error, please try again.' };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        updateProfile,
        subscribePremium,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
