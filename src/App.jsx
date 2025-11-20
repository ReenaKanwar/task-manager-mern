import React, { useEffect, useState } from 'react';
import Login from './components/pages/Login.jsx';
import Dashboard from './components/pages/Dashboard.jsx';
import './App.css' 

export default function App(){
  const [logged, setLogged] = useState(false);

  useEffect(()=> {
    setLogged(localStorage.getItem('tm_logged') === 'true');
  },[]);

  function onLogin(){
    localStorage.setItem('tm_logged', 'true');
    setLogged(true);
  }
  function onLogout(){
    localStorage.removeItem('tm_logged');
    setLogged(false);
  }

  return logged ? <Dashboard onLogout={onLogout} /> : <Login onLogin={onLogin} />
}
