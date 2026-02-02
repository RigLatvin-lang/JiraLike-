import { useState } from "react";
import Header from "./components/Header";
import "./Styles/NewProjectPage.css";
import { useNavigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { projectsAPI } from './services/api';

function NewProjectPage() {
  const [form, setForm] = useState({
    name: "",
    key: "",
    description: "",
    visibility: "private",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.key) {
      setError("Project Name and Key are required.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Отправляем только нужные поля (visibility не используется в модели)
      await projectsAPI.create({
        name: form.name,
        key: form.key.toUpperCase(), // Приводим к верхнему регистру
        description: form.description,
      });
      navigate('/');
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      } else {
        setError(err.response?.data?.detail || err.response?.data?.key?.[0] || 'Failed to create project');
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
    <div>
        <Header
      title="New Project"
      isAuth={isAuthenticated}
      onLogin={handleLogin}
      onRegister={handleRegister}
      onLogout={logout}
      />

      <main className="new-project-wrapper">
        <form className="new-project-card" onSubmit={handleSubmit}>
          <h1>Create New Project</h1>
          <p className="subtitle">
            Set up a new project and configure initial settings
          </p>

          {error && <div className="error">{error}</div>}

          <div className="field">
            <label>Project Name</label>
            <input
              name="name"
              type="text"
              placeholder="My Awesome Project"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Project Key</label>
            <input
              name="key"
              type="text"
              placeholder="AWP"
              value={form.key}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Optional project description"
              value={form.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="field">
            <label>Visibility</label>
            <select
              name="visibility"
              value={form.visibility}
              onChange={handleChange}
            >
              <option value="private">Private</option>
              <option value="public">Public</option>
            </select>
          </div>

          <button type="submit" className="create-btn" disabled={loading}>
            {loading ? 'Creating...' : 'Create Project'}
          </button>
        </form>
      </main>
    </div>
  );
}

export default NewProjectPage;
