import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '../services/api.js';

export default function Advanced(){
  const [summary,setSummary]=useState(null);
  const [comparison,setComparison]=useState([]);
  useEffect(()=>{ Promise.all([api.get('/analytics/summary'), api.get('/comparison')]).then(([s,c])=>{setSummary(s.data); setComparison(c.data);}).catch(()=>{}); },[]);
  return <main className="page">
    <h1>Advanced ESG Features</h1>
    <p className="lead">This page shows the upgraded project features: real analytics API, ESG scoring, benchmark comparison, report exports, feedback system, audit tracking and dashboard insights.</p>
    <div className="kpiGrid">
      <div className="kpi"><span>Overall ESG Score</span><strong>{summary?.kpis?.overallScore || 0}/100</strong></div>
      <div className="kpi"><span>Renewable Energy</span><strong>{summary?.kpis?.renewable || 0}%</strong></div>
      <div className="kpi"><span>Water Saving</span><strong>{summary?.kpis?.water || 0}%</strong></div>
      <div className="kpi"><span>Waste Recycled</span><strong>{summary?.kpis?.waste || 0}%</strong></div>
    </div>
    <div className="chartCard"><h2>Benchmark Analysis</h2><ResponsiveContainer width="100%" height={320}><BarChart data={comparison}><XAxis dataKey="company_name"/><YAxis/><Tooltip/><Legend/><Bar dataKey="environment_score"/><Bar dataKey="social_score"/><Bar dataKey="governance_score"/><Bar dataKey="overall_score"/></BarChart></ResponsiveContainer></div>
    <section className="cards three">
      <div className="card"><h2>Advanced Analytics</h2><p>Live KPI calculation from database and visual charts for environment, social and governance performance.</p></div>
      <div className="card"><h2>Benchmark Comparison</h2><p>Compare RIL ESG performance with industry benchmark and best-practice target values.</p></div>
      <div className="card"><h2>Report System</h2><p>User can download TXT, JSON and print/save the report as PDF from browser.</p></div>
      <div className="card"><h2>Feedback Module</h2><p>Users can submit feedback. Admin can view feedback in dashboard.</p></div>
      <div className="card"><h2>Audit Logs</h2><p>Admin actions for comparison records are stored in audit log table.</p></div>
      <div className="card"><h2>CSV Export</h2><p>Admin can export module data as CSV for project reporting.</p></div>
    </section>
  </main>
}
