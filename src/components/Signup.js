import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../api';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    try {
      await signup({ name, email, password });
      navigate('/login');
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Signup failed');
    }
  }

  return (
    <div className="page-card">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} type="text" required />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </label>
        <button type="submit">Create Account</button>
        {message && <div className="form-error">{message}</div>}
      </form>
    </div>
  );
}
