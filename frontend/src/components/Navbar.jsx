import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { getStoredUser } from '../utils/auth.js';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getStoredUser();
  const [dark,setDark]=useState(localStorage.getItem('theme')==='dark');
  useEffect(()=>{ document.body.classList.toggle('dark', dark); localStorage.setItem('theme', dark?'dark':'light'); },[dark]);
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login'); };
  return <nav className="navbar">
    <Link to="/" className="brand">🌱 ESG Analysis</Link>
    <div className="navlinks">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/esg">ESG</NavLink>
      <NavLink to="/company">Company</NavLink>
      <NavLink to="/environment">Environment</NavLink>
      <NavLink to="/ratings">Ratings</NavLink>
      <NavLink to="/gallery">Photos</NavLink>
      <NavLink to="/brsr-tool">BRSR Tool</NavLink>
      <NavLink to="/advanced">Advanced</NavLink>
      <button className="themeToggle" onClick={()=>setDark(!dark)}>{dark?'Light':'Dark'}</button>
      {user ? <>
        <NavLink to={user.role === 'admin' ? '/admin' : '/user'}>{user.name || 'Dashboard'}</NavLink>
        <button onClick={logout} className="smallBtn">Logout</button>
      </> : <NavLink to="/login">Login</NavLink>}
    </div>
  </nav>;
}
