import React, { useState } from "react";
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('auth/token/', { email, password });
      onLogin(res.data);
      navigate('/dashboard');
    } catch (err) {
      alert('Login failed: check credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card-wrap">
      <form className="auth-card" onSubmit={submit}>
        <h3>Login</h3>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn" disabled={loading}>{loading ? '...' : 'Login'}</button>
      </form>
    </div>
  );
}