import './Styles/HomePage.css';
import Header from './components/Header';
import { useNavigate } from 'react-router-dom';

const projects = [
  { id: 1, name: 'CRM System', key: 'CRM', issues: 12 },
  { id: 2, name: 'Web Platform', key: 'WEB', issues: 24 },
  { id: 3, name: 'Mobile App', key: 'MOB', issues: 8 },
];

const myIssues = [
  { id: 1, key: 'CRM-12', title: 'Login error', status: 'In Progress', priority: 'High' },
  { id: 2, key: 'WEB-7', title: 'Update API', status: 'To Do', priority: 'Medium' },
  { id: 3, key: 'MOB-3', title: 'Fix layout', status: 'Done', priority: 'Low' },
];

function HomePage() {

  const navigate = useNavigate();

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
      isAuth={false}
      onLogin={handleLogin}
      onRegister={handleRegister}
      />

      {/* Projects */}
      <section className="widget">
        <div className="widget-header">
          <h2>Projects</h2>
          <button className="add-button" onClick={() => navigate('/NewProjectPage')}>+ New project</button>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.name}</h3>
              <span className="project-key">{project.key}</span>
              <p>{project.issues} issues</p>
            </div>
          ))}
        </div>
      </section>

      {/* My Issues */}
      <section className="widget">
        <div className="widget-header">
          <h2>My issues</h2>
        </div>

        <div className="issues-list">
          {myIssues.map((issue) => (
            <div key={issue.id} className="issue-row">
              <span className="issue-key">{issue.key}</span>
              <span className="issue-title">{issue.title}</span>
              <span className={`status ${issue.status.replace(' ', '').toLowerCase()}`}>
                {issue.status}
              </span>
              <span className={`priority ${issue.priority.toLowerCase()}`}>
                {issue.priority}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
