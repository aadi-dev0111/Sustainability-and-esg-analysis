import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { Home, ESGIntro, Company, Environment, Social, Governance, Ratings, Challenges, Future, Conclusion, Gallery, BRSRTool } from './pages/PublicPages.jsx';
import { Login, Register } from './pages/Auth.jsx';
import AdminDashboard from './dashboard/AdminDashboard.jsx';
import UserDashboard from './dashboard/UserDashboard.jsx';
import Advanced from './pages/Advanced.jsx';

export default function App(){
  return <><Navbar/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/esg" element={<ESGIntro/>}/>
    <Route path="/company" element={<Company/>}/>
    <Route path="/environment" element={<Environment/>}/>
    <Route path="/social" element={<Social/>}/>
    <Route path="/governance" element={<Governance/>}/>
    <Route path="/ratings" element={<Ratings/>}/>
    <Route path="/challenges" element={<Challenges/>}/>
    <Route path="/future" element={<Future/>}/>
    <Route path="/conclusion" element={<Conclusion/>}/>
    <Route path="/gallery" element={<Gallery/>}/>
    <Route path="/brsr-tool" element={<BRSRTool/>}/>
    <Route path="/advanced" element={<Advanced/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>}/>
    <Route path="/user" element={<ProtectedRoute><UserDashboard/></ProtectedRoute>}/>
  </Routes><Footer/></>
}
