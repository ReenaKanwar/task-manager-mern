import React, { useState } from 'react';

export default function Login({ onLogin }){
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  function submit(e){
    e.preventDefault();
    if(email === 'user@test.com' && pass === '12345'){
      onLogin();
    } else {
      setErr('Invalid credentials — try user@test.com / 12345');
    }
  }

  return (
    <div className="login-screen">
      <div className="login-box">
        <div className="avatar">👤</div>
        <h2>Login</h2>
        <form onSubmit={submit}>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="user@test.com" />
          <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="12345" type="password" />
          <button className="login-btn" type="submit">Log In</button>
          {err && <div className="error">{err}</div>}
        </form>
        <div className="login-footer">© 2024 Your Company</div>
      </div>
    </div>
  );
}
