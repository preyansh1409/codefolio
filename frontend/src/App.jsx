import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

// Pages
import PublicSnippets from './pages/PublicSnippets';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateSnippet from './pages/CreateSnippet';
import SnippetDetails from './pages/SnippetDetails';
import ProfileCMS from './pages/ProfileCMS';
import ProjectsCMS from './pages/ProjectsCMS';
import SkillsCMS from './pages/SkillsCMS';
import Portfolio from './pages/Portfolio';
import VisualBuilder from './pages/VisualBuilder';
import Messages from './pages/Messages';
import ExperienceCMS from './pages/ExperienceCMS';
import ClientsCMS from './pages/ClientsCMS';

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <Router>
        <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flexGrow: 1 }}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<PublicSnippets />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/snippets/:id" element={<SnippetDetails />} />

              {/* Private Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <ProfileCMS />
                  </PrivateRoute>
                }
              />
              <Route
                path="/projects"
                element={
                  <PrivateRoute>
                    <ProjectsCMS />
                  </PrivateRoute>
                }
              />
              <Route
                path="/skills"
                element={
                  <PrivateRoute>
                    <SkillsCMS />
                  </PrivateRoute>
                }
              />
              <Route
                path="/experience"
                element={
                  <PrivateRoute>
                    <ExperienceCMS />
                  </PrivateRoute>
                }
              />
              <Route
                path="/clients"
                element={
                  <PrivateRoute>
                    <ClientsCMS />
                  </PrivateRoute>
                }
              />
              <Route
                path="/messages"
                element={
                  <PrivateRoute>
                    <Messages />
                  </PrivateRoute>
                }
              />
              <Route
                path="/visual-builder"
                element={
                  <PrivateRoute>
                    <VisualBuilder />
                  </PrivateRoute>
                }
              />
              <Route
                path="/create-snippet"
                element={
                  <PrivateRoute>
                    <CreateSnippet />
                  </PrivateRoute>
                }
              />
              <Route
                path="/edit-snippet/:id"
                element={
                  <PrivateRoute>
                    <CreateSnippet />
                  </PrivateRoute>
                }
              />
              <Route path="/:username" element={<Portfolio />} />
            </Routes>
          </main>
        </div>
      </Router>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
