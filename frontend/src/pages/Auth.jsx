import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';

export function Login(){
  const [form,setForm]=useState({email:'',password:''});
  const [msg,setMsg]=useState('');
  const nav=useNavigate();
  async function submit(e){
    e.preventDefault(); setMsg('');
    if(!form.email || !form.password) return setMsg('All fields are required');
    try{ const {data}=await api.post('/auth/login',form); localStorage.setItem('token',data.token); localStorage.setItem('user',JSON.stringify(data.user)); nav(data.user.role==='admin'?'/admin':'/user'); }
    catch(err){ setMsg(err.response?.data?.message || 'Login failed'); }
  }
  return <main className="auth"><form onSubmit={submit} className="authBox"><h1>Login</h1><p className="hint">Admin: admin@esg.com / admin123<br/>User: user@esg.com / user123</p><input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>{msg&&<p className="error">{msg}</p>}<button className="btn">Login</button><p>New user? <Link to="/register">Register</Link></p></form></main>
}

export function Register(){
  const [form,setForm]=useState({name:'',email:'',password:''});
  const [msg,setMsg]=useState(''); const nav=useNavigate();
  async function submit(e){e.preventDefault(); if(!form.name||!form.email||!form.password) return setMsg('All fields are required'); try{await api.post('/auth/register',form); alert('Registration successful'); nav('/login')}catch(err){setMsg(err.response?.data?.message || 'Registration failed')}}
  return <main className="auth"><form onSubmit={submit} className="authBox"><h1>Register</h1><input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input type="password" placeholder="Password min 6 chars" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>{msg&&<p className="error">{msg}</p>}<button className="btn">Create Account</button></form></main>
}
