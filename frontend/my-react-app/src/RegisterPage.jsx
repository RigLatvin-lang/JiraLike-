import { useState } from 'react';
import './Styles/RegisterPage.css';

function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    console.log('Register data:', form);

    // TODO: request to backend
  };

  return (
    <div className="register-wrapper">
      <form className="register-card" onSubmit={handleSubmit}>
        <h1 className="register-title">Create account</h1>
        <p className="register-subtitle">
          Start managing your projects in one place
        </p>

        {error && <div className="register-error">{error}</div>}

        <div className="field">
          <label>Name</label>
          <input
            name="name"
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Confirm password</label>
          <input
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={form.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <button className="register-button" type="submit">
          Create account
        </button>

        <div className="register-footer">
          <span>Already have an account?</span>
          <a href="/login">Sign in</a>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
