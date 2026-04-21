import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    try {
      const data = await login({ email, password });
      onLogin(data.access_token);
      navigate('/listings');
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Login failed');
    }
  }

  return (
    <div className="page-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </label>
        <button type="submit">Log In</button>
        {message && <div className="form-error">{message}</div>}
      </form>
    </div>
  );
}
