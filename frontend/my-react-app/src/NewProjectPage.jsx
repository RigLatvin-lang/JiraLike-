import { useState } from "react";
import Header from "./components/Header";
import "./Styles/NewProjectPage.css";
import { useNavigate } from 'react-router-dom';

function NewProjectPage() {
  const [form, setForm] = useState({
    name: "",
    key: "",
    description: "",
    visibility: "private",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.key) {
      setError("Project Name and Key are required.");
      return;
    }

    setError("");
    console.log("Create project:", form);
    // TODO: send request to backend
  };
  const navigate = useNavigate();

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
      isAuth={false}
      onLogin={handleLogin}
      onRegister={handleRegister}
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

          <button type="submit" className="create-btn">
            Create Project
          </button>
        </form>
      </main>
    </div>
  );
}

export default NewProjectPage;
