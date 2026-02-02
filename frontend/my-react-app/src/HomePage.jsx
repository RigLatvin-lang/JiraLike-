import { useState, useEffect } from 'react';
import './Styles/HomePage.css';
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { projectsAPI, issuesAPI } from './services/api';

function HomePage() {
  const [projects, setProjects] = useState([]);
  const [myIssues, setMyIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [projectsData, issuesData] = await Promise.all([
        projectsAPI.getAll(),
        issuesAPI.getAll(),
      ]);
      setProjects(projectsData);
      setMyIssues(issuesData);
    } catch (err) {
      setError('Failed to load data');
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    navigate('/login');
  };
  const handleRegister = () => {
    navigate('/register');
  };
  return (
    <div className="home-page">
      <h1 className="home-title">JiraLike</h1>
      <Header
      title="Home"
      isAuth={isAuthenticated}
      onLogin={handleLogin}
      onRegister={handleRegister}
      onLogout={logout}
      />

      {!isAuthenticated ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Please log in to view your projects and issues.</p>
        </div>
      ) : loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Loading...</p>
        </div>
      ) : error ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
          <p>{error}</p>
        </div>
      ) : (
        <>
          {/* Projects */}
          <section className="widget">
            <div className="widget-header">
              <h2>Projects</h2>
              <button className="add-button" onClick={() => navigate('/NewProjectPage')}>+ New project</button>
            </div>

            <div className="projects-grid">
              {projects.length === 0 ? (
                <p style={{ padding: '1rem' }}>No projects yet. Create your first project!</p>
              ) : (
                projects.map((project) => (
                  <div key={project.id} className="project-card">
                    <h3>{project.name}</h3>
                    <span className="project-key">{project.key}</span>
                    <p>{project.issues?.length || 0} issues</p>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* My Issues */}
          <section className="widget">
            <div className="widget-header">
              <h2>My issues</h2>
            </div>

            <div className="issues-list">
              {myIssues.length === 0 ? (
                <p style={{ padding: '1rem' }}>No issues yet.</p>
              ) : (
                myIssues.map((issue) => (
                  <div key={issue.id} className="issue-row">
                    <span className="issue-key">{issue.project?.key}-{issue.id}</span>
                    <span className="issue-title">{issue.title}</span>
                    <span className={`status ${issue.status.replace(' ', '').toLowerCase()}`}>
                      {issue.status}
                    </span>
                    <span className={`priority ${issue.priority.toLowerCase()}`}>
                      {issue.priority}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default HomePage;
