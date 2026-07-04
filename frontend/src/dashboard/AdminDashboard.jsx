import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const modules = {
  company: ['company_name','industry_sector','market_position','business_segments','description'],
  environment: ['company_id','emission_target','renewable_energy','water_conservation','waste_management','circular_economy','net_zero_target'],
  social: ['company_id','employee_welfare','diversity','community_development','health_safety','supply_chain_ethics','stakeholder_engagement'],
  governance: ['company_id','board_composition','executive_compensation','risk_management','compliance_ethics','transparency_disclosure','anti_corruption_policy'],
  ratings: ['company_id','msci_rating','sustainalytics_rating','sp_global_score','awards','recognition'],
  challenges: ['company_id','challenges','opportunities'],
  'future-strategy': ['company_id','net_zero_plan','green_energy_plan','technology_plan','collaboration_plan','sustainable_growth_plan'],
  reports: ['company_id','title','summary']
};

const compareFields = ['company_name','environment_score','social_score','governance_score','remarks'];

export default function AdminDashboard(){
  const [active,setActive]=useState('overview');
  const [rows,setRows]=useState([]);
  const [form,setForm]=useState({});
  const [compareForm,setCompareForm]=useState({company_name:'',environment_score:'',social_score:'',governance_score:'',remarks:''});
  const [editId,setEditId]=useState(null);
  const [msg,setMsg]=useState('');
  const [summary,setSummary]=useState(null);
  const [comparison,setComparison]=useState([]);
  const [feedback,setFeedback]=useState([]);
  const [logs,setLogs]=useState([]);

  const fields=modules[active] || [];
  const empty=()=>Object.fromEntries(fields.map(f=>[f, f==='company_id'?'1':'']));

  async function loadOverview(){
    const [summaryRes, comparisonRes, feedbackRes, logsRes] = await Promise.all([
      api.get('/analytics/summary'),
      api.get('/comparison'),
      api.get('/feedback').catch(()=>({data:[]})),
      api.get('/audit-logs').catch(()=>({data:[]}))
    ]);
    setSummary(summaryRes.data);
    setComparison(comparisonRes.data);
    setFeedback(feedbackRes.data);
    setLogs(logsRes.data);
  }

  async function load(){
    setMsg('');
    if(active === 'overview' || active === 'comparison') return loadOverview();
    const {data}=await api.get('/'+active);
    setRows(data); setForm(empty()); setEditId(null);
  }

  useEffect(()=>{load().catch((err)=>setMsg(err.response?.data?.message || 'Backend not connected. Start backend server.'))},[active]);

  async function save(e){
    e.preventDefault(); setMsg('');
    if(fields.some(f=>!String(form[f]||'').trim())) return setMsg('All fields are required');
    try{
      editId ? await api.put(`/${active}/${editId}`, form) : await api.post('/'+active, form);
      setMsg('Saved successfully'); load();
    }catch(err){ setMsg(err.response?.data?.message || 'Save failed'); }
  }

  async function del(id){
    if(confirm('Delete this record?')){ await api.delete(`/${active}/${id}`); load(); }
  }

  function edit(row){ setEditId(row.id); setForm(Object.fromEntries(fields.map(f=>[f,row[f]??'']))); window.scrollTo(0,0); }

  function exportCSV(){
    const csv = [ ['id', ...fields].join(','), ...rows.map(r=>['id',...fields].map((f,i)=>`"${String(i===0?r.id:r[f]??'').replaceAll('"','""')}"`).join(',')) ].join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const a = document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`${active}-data.csv`; a.click();
  }

  async function saveComparison(e){
    e.preventDefault(); setMsg('');
    if(compareFields.slice(0,4).some(f=>!String(compareForm[f]||'').trim())) return setMsg('Company and all scores are required');
    try{ await api.post('/comparison', compareForm); setCompareForm({company_name:'',environment_score:'',social_score:'',governance_score:'',remarks:''}); setMsg('Comparison added'); loadOverview(); }
    catch(err){ setMsg(err.response?.data?.message || 'Comparison save failed'); }
  }

  async function deleteComparison(id){
    if(confirm('Delete comparison record?')){ await api.delete('/comparison/'+id); loadOverview(); }
  }

  return <main className="dashboard">
    <aside className="sidebar">
      <h2>Admin Panel</h2>
      <button className={active==='overview'?'active':''} onClick={()=>setActive('overview')}>Advanced Overview</button>
      {Object.keys(modules).map(m=><button className={active===m?'active':''} onClick={()=>setActive(m)} key={m}>{m}</button>)}
      <button className={active==='comparison'?'active':''} onClick={()=>setActive('comparison')}>ESG Comparison</button>
    </aside>
    <section className="dashContent">
      {active === 'overview' && <Overview summary={summary} comparison={comparison} feedback={feedback} logs={logs} />}
      {active === 'comparison' && <section>
        <h1>Manage ESG Comparison / Benchmark</h1>
        <form className="crudForm" onSubmit={saveComparison}>{compareFields.map(f=><input key={f} placeholder={f.replaceAll('_',' ')} type={f.includes('score')?'number':'text'} min="0" max="100" value={compareForm[f]||''} onChange={e=>setCompareForm({...compareForm,[f]:e.target.value})}/>)}<button className="btn">Add Benchmark</button></form>
        {msg && <p className="error">{msg}</p>}
        <ComparisonTable rows={comparison} onDelete={deleteComparison}/>
      </section>}
      {modules[active] && <section>
        <div className="topRow"><h1>Manage {active}</h1><button className="smallBtn" onClick={exportCSV}>Export CSV</button></div>
        <form className="crudForm" onSubmit={save}>{fields.map(f=><input key={f} placeholder={f.replaceAll('_',' ')} value={form[f]||''} onChange={e=>setForm({...form,[f]:e.target.value})}/>)}{msg&&<p className="error">{msg}</p>}<button className="btn">{editId?'Update':'Add'} Record</button>{editId&&<button type="button" className="smallBtn" onClick={()=>{setEditId(null);setForm(empty())}}>Cancel Edit</button>}</form>
        <div className="tableWrap"><table><thead><tr><th>ID</th>{fields.map(f=><th key={f}>{f}</th>)}<th>Action</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.id}</td>{fields.map(f=><td key={f}>{String(r[f]||'').slice(0,100)}</td>)}<td><button onClick={()=>edit(r)}>Edit</button><button onClick={()=>del(r.id)}>Delete</button></td></tr>)}</tbody></table></div>
      </section>}
    </section>
  </main>
}

function Overview({summary, comparison, feedback, logs}){
  const cards = summary ? [
    ['Overall ESG Score', summary.kpis.overallScore + '/100'],
    ['Companies', summary.counts.companies],
    ['Reports', summary.counts.reports],
    ['Feedback', summary.counts.feedback]
  ] : [];
  return <section>
    <h1>Advanced ESG Analytics</h1>
    <div className="kpiGrid">{cards.map(([label,value])=><div className="kpi" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
    <div className="chartGrid">
      <div className="chartCard"><h3>Live ESG KPI Chart</h3><ResponsiveContainer width="100%" height={260}><BarChart data={summary?.chart||[]}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" /></BarChart></ResponsiveContainer></div>
      <div className="chartCard"><h3>Company Benchmark</h3><ResponsiveContainer width="100%" height={260}><BarChart data={comparison||[]}><XAxis dataKey="company_name"/><YAxis/><Tooltip/><Legend/><Bar dataKey="overall_score" /></BarChart></ResponsiveContainer></div>
    </div>
    <section className="cards two"><div className="card"><h2>Latest Rating</h2><p><b>MSCI:</b> {summary?.rating?.msci_rating || 'N/A'}</p><p><b>Sustainalytics:</b> {summary?.rating?.sustainalytics_rating || 'N/A'}</p><p><b>S&P:</b> {summary?.rating?.sp_global_score || 'N/A'}</p></div><div className="card"><h2>Advanced Features Added</h2><p>Analytics API, ESG score calculator, benchmark comparison, feedback collection, audit logs, CSV export, PDF-style report print, dark mode and search filters.</p></div></section>
    <h2>Recent Feedback</h2><SimpleTable rows={feedback}/>
    <h2>Audit Logs</h2><SimpleTable rows={logs}/>
  </section>
}

function ComparisonTable({rows,onDelete}){
  return <div className="tableWrap"><table><thead><tr><th>Company</th><th>Environment</th><th>Social</th><th>Governance</th><th>Overall</th><th>Remarks</th><th>Action</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.company_name}</td><td>{r.environment_score}</td><td>{r.social_score}</td><td>{r.governance_score}</td><td>{r.overall_score}</td><td>{r.remarks}</td><td><button onClick={()=>onDelete(r.id)}>Delete</button></td></tr>)}</tbody></table></div>
}

function SimpleTable({rows=[]}){
  const keys = useMemo(()=> rows[0] ? Object.keys(rows[0]).slice(0,6) : [], [rows]);
  if(!rows.length) return <p className="hint">No records found.</p>;
  return <div className="tableWrap"><table><thead><tr>{keys.map(k=><th key={k}>{k}</th>)}</tr></thead><tbody>{rows.slice(0,8).map((r,i)=><tr key={i}>{keys.map(k=><td key={k}>{String(r[k] ?? '').slice(0,120)}</td>)}</tr>)}</tbody></table></div>
}
