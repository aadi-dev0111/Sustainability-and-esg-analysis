import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';
import ChartBox from '../components/ChartBox.jsx';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function UserDashboard(){
  const [data,setData]=useState({company:[],environment:[],social:[],governance:[],ratings:[],challenges:[],future:[],reports:[]});
  const [summary,setSummary]=useState(null);
  const [comparison,setComparison]=useState([]);
  const [q,setQ]=useState('');
  const [msg,setMsg]=useState('');
  const [feedback,setFeedback]=useState({name:'',email:'',message:'',rating:5});

  useEffect(()=>{
    Promise.all(['company','environment','social','governance','ratings','challenges','future-strategy','reports'].map(m=>api.get('/'+m))
      .concat([api.get('/analytics/summary'), api.get('/comparison')]))
      .then(res=>setData({company:res[0].data,environment:res[1].data,social:res[2].data,governance:res[3].data,ratings:res[4].data,challenges:res[5].data,future:res[6].data,reports:res[7].data}) || setSummary(res[8].data) || setComparison(res[9].data))
      .catch(()=>setMsg('Backend not connected. Start backend and MySQL.'));
  },[]);

  const text = JSON.stringify(data, null, 2);
  const filteredEntries = useMemo(()=> Object.entries(data).map(([key,rows])=> [key, rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q.toLowerCase()))]).filter(([_,rows])=>!q || rows.length), [data,q]);

  function downloadTxt(){ const blob=new Blob([`Sustainability and ESG Analysis Report\nReliance Industries Limited\n\n${text}`],{type:'text/plain'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='RIL_ESG_Report.txt'; a.click(); }
  function printReport(){ window.print(); }
  function downloadJSON(){ const blob=new Blob([text],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='ril-esg-data.json'; a.click(); }
  async function submitFeedback(e){
    e.preventDefault(); setMsg('');
    if(!feedback.name || !feedback.email || !feedback.message) return setMsg('Feedback me name, email aur message required hai');
    try{ const {data}=await api.post('/feedback', feedback); setMsg(data.message); setFeedback({name:'',email:'',message:'',rating:5}); }
    catch(err){ setMsg(err.response?.data?.message || 'Feedback submit failed'); }
  }

  return <main className="page printArea">
    <div className="topRow"><h1>User Dashboard</h1><div className="actions"><button className="btn" onClick={downloadTxt}>Download TXT</button><button className="btn outline" onClick={downloadJSON}>Download JSON</button><button className="btn outline" onClick={printReport}>Print / Save PDF</button></div></div>
    {msg && <p className="hint">{msg}</p>}
    <input className="search" placeholder="Search ESG data, ratings, company, challenges..." value={q} onChange={e=>setQ(e.target.value)}/>
    <div className="kpiGrid">
      <div className="kpi"><span>Overall ESG Score</span><strong>{summary?.kpis?.overallScore || 0}/100</strong></div>
      <div className="kpi"><span>Emission Target</span><strong>{summary?.kpis?.emission || 0}%</strong></div>
      <div className="kpi"><span>Renewable Energy</span><strong>{summary?.kpis?.renewable || 0}%</strong></div>
      <div className="kpi"><span>Waste Recycled</span><strong>{summary?.kpis?.waste || 0}%</strong></div>
    </div>
    <div className="chartGrid">
      <div className="chartCard"><h3>ESG Radar View</h3><ResponsiveContainer width="100%" height={280}><RadarChart data={[{name:'Environment',score:summary?.kpis?.renewable || 0},{name:'Social',score:78},{name:'Governance',score:84},{name:'Waste',score:summary?.kpis?.waste || 0},{name:'Water',score:summary?.kpis?.water || 0}]}><PolarGrid/><PolarAngleAxis dataKey="name"/><PolarRadiusAxis/><Radar dataKey="score" fillOpacity={0.4}/></RadarChart></ResponsiveContainer></div>
      <div className="chartCard"><h3>Benchmark Comparison</h3><ResponsiveContainer width="100%" height={280}><BarChart data={comparison}><XAxis dataKey="company_name"/><YAxis/><Tooltip/><Legend/><Bar dataKey="overall_score" /></BarChart></ResponsiveContainer></div>
    </div>
    <ChartBox />
    <section className="card"><h2>AI Style ESG Insight Summary</h2><p>RIL shows strong ESG focus through emission reduction, renewable energy integration, circular economy actions, community development and governance practices. The dashboard also shows improvement scope by comparing RIL with benchmark and best-practice target values.</p></section>
    {filteredEntries.length ? <div className="reportGrid">{filteredEntries.map(([key,rows])=><section className="card" key={key}><h2>{key.toUpperCase()}</h2>{rows.map((r,i)=><pre key={i}>{JSON.stringify(r,null,2)}</pre>)}</section>)}</div> : <p>No result found</p>}
    <section className="card noPrint"><h2>Submit Feedback</h2><form className="crudForm" onSubmit={submitFeedback}><input placeholder="Name" value={feedback.name} onChange={e=>setFeedback({...feedback,name:e.target.value})}/><input placeholder="Email" value={feedback.email} onChange={e=>setFeedback({...feedback,email:e.target.value})}/><input placeholder="Rating 1-5" type="number" min="1" max="5" value={feedback.rating} onChange={e=>setFeedback({...feedback,rating:e.target.value})}/><input placeholder="Message" value={feedback.message} onChange={e=>setFeedback({...feedback,message:e.target.value})}/><button className="btn">Submit Feedback</button></form></section>
  </main>
}
