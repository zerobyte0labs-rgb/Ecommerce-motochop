import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store.jsx';

function AuthForm({ mode }) {
  const { login, register } = useStore();
  const nav = useNavigate();
  const reg = mode === 'register';
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (reg && f.name.trim().length < 2) err.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) err.email = 'Enter a valid email address.';
    if (f.password.length < 6) err.password = 'Password needs at least 6 characters.';
        if (!Object.keys(err).length) { const r = await (reg ? register(f) : login(f)); if (r) err.form = r; else return nav('/'); }
    setErrors(err);
  };

  return (
    <div className="wrap section auth">
      <form onSubmit={submit} noValidate>
        <h1>{reg ? 'Create your account' : 'Log in'}</h1>
        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        {reg && <label className="field">Full name<input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <span className="error" role="alert">{errors.name}</span>}</label>}
        <label className="field">Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />{errors.email && <span className="error" role="alert">{errors.email}</span>}</label>
        <label className="field">Password<input type="password" value={f.password} onChange={set('password')} autoComplete={reg ? 'new-password' : 'current-password'} aria-invalid={!!errors.password} />{errors.password && <span className="error" role="alert">{errors.password}</span>}</label>
        <button className="btn lg block">{reg ? 'Create account' : 'Log in'}</button>
        <p className="muted">{reg ? <>Already registered? <Link to="/login">Log in</Link></> : <>New here? <Link to="/register">Create an account</Link></>}</p>
        <p className="muted">Demo auth stored in your browser only. Replace with a secure backend before launch.</p>
      </form>
    </div>
  );
}
export const Login = () => <AuthForm mode="login" />;
export const Register = () => <AuthForm mode="register" />;
