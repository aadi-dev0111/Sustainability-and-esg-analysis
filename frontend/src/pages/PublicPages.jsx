import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ChartBox from '../components/ChartBox.jsx';

const img = (name) => `/assets/${name}`;
const metricCards = [
  ['50%', 'Emissions Reduction Target', 'Target by 2030 across energy and material businesses.'],
  ['36%', 'Renewable Energy', 'Renewable integration through solar and wind projects.'],
  ['28%', 'Water Conservation', 'Freshwater saving through recycling and harvesting.'],
  ['95%', 'Waste Management', 'Operational waste recycled, reused or co-processed.']
];

export function Home(){
  return <main>
    <section className="hero photoHero">
      <div>
        <span className="badge">Reliance Industries Limited ESG Analysis</span>
        <h1>Sustainability and ESG Analysis of a Top Indian Company</h1>
        <p>A complete MCA project web platform with photos, dashboards, charts, authentication, CRUD APIs, reports and ESG analysis modules.</p>
        <div className="actions"><Link className="btn" to="/user">View ESG Report</Link><Link className="btn outline" to="/brsr-tool">BRSR/ESG Tool</Link><Link className="btn outline" to="/gallery">View Photos</Link></div>
      </div>
      <div className="heroPhoto"><img src={img('hero-esg.svg')} alt="ESG sustainability visual" /></div>
    </section>
    <section className="cards three">
      {[
        ['Environmental','environment.svg','Energy, emissions, water, waste and climate practices.'],
        ['Social','social.svg','Employees, community, safety, diversity and stakeholders.'],
        ['Governance','governance.svg','Leadership, ethics, transparency, risk and accountability.']
      ].map(([x,p,d])=><div className="card imageCard" key={x}><img src={img(p)} alt={x}/><h3>{x}</h3><p>{d}</p></div>)}
    </section>
    <section className="cards four">{metricCards.map(([n,t,d])=><div className="kpi" key={t}><span>{t}</span><strong>{n}</strong><p>{d}</p></div>)}</section>
    <ChartBox />
  </main>
}

export function ESGIntro(){return <PhotoPage image="hero-esg.svg" title="What is ESG?" items={['Environmental: impact on planet including emissions, energy, water and waste.','Social: how company treats employees, customers, suppliers and communities.','Governance: leadership, ethics, transparency, risk management and accountability.','ESG matters because it supports investor confidence, regulatory compliance, brand reputation and long-term sustainability.']} />}
export function Company(){return <PhotoPage image="company.svg" title="Company Overview" items={['Company: Reliance Industries Limited','Industry: Energy, petrochemicals, retail, digital services and new energy.','Market Position: One of India’s largest diversified conglomerates.','Segments: Oil to Chemicals, Jio Platforms, Reliance Retail, New Energy and Materials.']} />}
export function Environment(){return <main><PhotoPage image="environment.svg" title="Environmental Performance" items={['50% emissions reduction target by 2030.','36% renewable energy integration.','28% freshwater consumption reduction.','95% operational waste recycled/reused.','Circular economy and net-zero target by 2040.']} /><ChartBox /></main>}
export function Social(){return <PhotoPage image="social.svg" title="Social Responsibility" items={['Employee welfare and skill development.','Diversity and inclusion.','Community development in education, healthcare and infrastructure.','Health and safety practices.','Supply chain ethics and stakeholder engagement.']} />}
export function Governance(){return <PhotoPage image="governance.svg" title="Governance and Ethics" items={['Board composition and independent directors.','Executive compensation linked with responsible performance.','Risk management framework.','Compliance and ethics programs.','Transparency, disclosure and anti-corruption policy.']} />}
export function Ratings(){return <PhotoPage image="ratings.svg" title="ESG Ratings and Recognition" items={['MSCI ESG Rating: AAA Rating.','Sustainalytics: Low ESG Risk.','S&P Global ESG Score: Top quartile performance.','Awards: ESG Excellence Award and Green Company recognition.','Diversity and sustainable leadership recognition.']} />}
export function Challenges(){return <PhotoPage image="future.svg" title="Challenges and Opportunities" items={['Challenges: Energy transition, balancing growth and sustainability, supply chain vulnerabilities, changing ESG regulations.','Opportunities: Green energy leadership, circular economy innovation, sustainable technology development, stronger brand value and responsible investment.']} />}
export function Future(){return <PhotoPage image="future.svg" title="Future Outlook" items={['Achieving net-zero by 2040.','Scaling solar, wind and green hydrogen.','Using AI, IoT and analytics for resource efficiency.','Collaborating with stakeholders.','Sustainable business growth and stakeholder value.']} />}
export function Conclusion(){return <PhotoPage image="gallery-banner.svg" title="Conclusion" items={['RIL’s ESG journey shows a comprehensive approach toward sustainability.','The company focuses on environmental stewardship, social responsibility and robust governance.','Strong ESG strategy supports stakeholder trust and India’s sustainable development goals.','Future growth can be aligned with a greener and more equitable economy.']} />}

export function Gallery(){
  const data=[['Home ESG Banner','hero-esg.svg'],['Company Overview','company.svg'],['Environmental Performance','environment.svg'],['Social Responsibility','social.svg'],['Governance & Ethics','governance.svg'],['Ratings & Recognition','ratings.svg'],['Future Outlook','future.svg'],['Project Gallery Banner','gallery-banner.svg']];
  return <main className="page"><h1>ESG Project Photo Gallery</h1><p className="lead">These copyright-safe SVG photos/illustrations are included inside <b>frontend/public/assets</b> and used across the website.</p><div className="galleryGrid">{data.map(([t,p])=><div className="card imageCard" key={p}><img src={img(p)} alt={t}/><h3>{t}</h3></div>)}</div></main>
}

export function BRSRTool(){
 const [form,setForm]=useState({company:'Reliance Industries Limited',framework:'BRSR',emissions:50,renewable:36,water:28,waste:95,safety:82,diversity:76,community:80,board:84,ethics:88,risk:82});
 const n=(v)=>Math.max(0,Math.min(100,Number(v)||0));
 const env=Math.round((n(form.emissions)+n(form.renewable)+n(form.water)+n(form.waste))/4);
 const social=Math.round((n(form.safety)+n(form.diversity)+n(form.community))/3);
 const governance=Math.round((n(form.board)+n(form.ethics)+n(form.risk))/3);
 const overall=Math.round((env+social+governance)/3);
 const frameworkNote={
   BRSR:'BRSR style mapping focuses on Indian Business Responsibility and Sustainability Reporting indicators such as emissions, energy, water, employee wellbeing, communities and governance accountability.',
   GRI:'GRI style mapping focuses on universal sustainability disclosures, impact materiality and topic-wise reporting metrics.',
   SASB:'SASB style mapping focuses on financially material ESG metrics useful for investors and industry-specific risk analysis.'
 };
 const scoreBand= overall>=80 ? 'Excellent' : overall>=65 ? 'Good' : overall>=50 ? 'Average' : 'Needs Improvement';
 const update=(e)=>setForm({...form,[e.target.name]:e.target.value});
 const csv=`Company,Framework,Environmental Score,Social Score,Governance Score,Overall ESG Score,Score Band\n${form.company},${form.framework},${env},${social},${governance},${overall},${scoreBand}`;
 const downloadCSV=()=>{ const blob=new Blob([csv],{type:'text/csv'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='brsr_esg_score_report.csv'; a.click(); };
 const frameworkMetrics = [
  ['E1','GHG Emissions / Carbon Intensity','Environmental'],
  ['E2','Renewable Energy Usage','Environmental'],
  ['E3','Water Conservation','Environmental'],
  ['E4','Waste Recycling / Circularity','Environmental'],
  ['S1','Employee Welfare & Safety','Social'],
  ['S2','Diversity & Inclusion','Social'],
  ['S3','Community Development','Social'],
  ['G1','Board Independence','Governance'],
  ['G2','Ethics, Compliance & Transparency','Governance'],
  ['G3','Risk Management','Governance']
 ];
 const input=(name,label)=><label>{label}<input name={name} value={form[name]} onChange={update} type="number" min="0" max="100" /></label>;
 return <main className="page">
   <section className="photoPageHeader brsrHero"><div><span className="badge">Startup / Product MVP</span><h1>BRSR / ESG Dashboard Tool</h1><p className="lead">A tech/data based MVP that takes company sustainability data and automatically generates ESG scores using GRI, SASB or BRSR-style scoring logic. This module can be presented as a future startup/product feature.</p><div className="actions"><a className="btn" href="#calculator">Calculate Score</a><button className="btn outline" onClick={downloadCSV}>Download CSV</button></div></div><img src={img('brsr-dashboard.svg')} alt="BRSR ESG dashboard"/></section>
   <section className="cards three">
     <div className="card"><h3>1. Data Input</h3><p>Admin/user enters company data like emissions, energy, water, waste, employee welfare, diversity, community impact, compliance and governance practices.</p></div>
     <div className="card"><h3>2. Framework Mapping</h3><p>Select framework such as <b>GRI</b>, <b>SASB</b> or <b>BRSR</b>. The tool maps data points into Environmental, Social and Governance categories.</p></div>
     <div className="card"><h3>3. Auto ESG Score</h3><p>The system calculates E, S, G and overall ESG score, then shows charts, benchmark comparison, export and report download.</p></div>
   </section>
   <section id="calculator" className="brsrCalc">
    <div className="chartCard"><h2>Company Data Input</h2><div className="calcForm"><label>Company Name<input name="company" value={form.company} onChange={update}/></label><label>Framework<select name="framework" value={form.framework} onChange={update}><option>BRSR</option><option>GRI</option><option>SASB</option></select></label>{input('emissions','Emission Reduction / Carbon Management')}{input('renewable','Renewable Energy Usage')}{input('water','Water Conservation')}{input('waste','Waste Recycling / Circularity')}{input('safety','Employee Welfare & Safety')}{input('diversity','Diversity & Inclusion')}{input('community','Community Development')}{input('board','Board Independence')}{input('ethics','Ethics, Compliance & Transparency')}{input('risk','Risk Management')}</div></div>
    <div className="chartCard scorePanel"><h2>Auto Generated ESG Score</h2><div className="scoreCircle"><strong>{overall}</strong><span>/100</span></div><h3>{scoreBand}</h3><p>{frameworkNote[form.framework]}</p><div className="miniScores"><div><b>{env}</b><span>Environmental</span></div><div><b>{social}</b><span>Social</span></div><div><b>{governance}</b><span>Governance</span></div></div></div>
   </section>
   <section className="chartCard"><h2>BRSR/ESG Scoring Metrics</h2><div className="tableWrap"><table><thead><tr><th>Code</th><th>Metric</th><th>Category</th><th>Dashboard Use</th></tr></thead><tbody>{frameworkMetrics.map(([c,m,cat])=><tr key={c}><td><b>{c}</b></td><td>{m}</td><td>{cat}</td><td>Score calculation, comparison and report generation</td></tr>)}</tbody></table></div></section>
   <section className="cards two">
     <div className="card"><h2>MVP Features Added</h2><ul className="niceList"><li>Company ESG data entry</li><li>GRI / SASB / BRSR framework selection</li><li>Automatic score calculation</li><li>Environmental, Social, Governance score split</li><li>Benchmark comparison</li><li>CSV, JSON, TXT and PDF/print report export</li></ul></div>
     <div className="card"><h2>Startup/Product Scope</h2><ul className="niceList"><li>Can become SaaS dashboard for Indian companies</li><li>Useful for BRSR reporting and ESG tracking</li><li>Can support Excel upload in future</li><li>Can sell as compliance analytics tool</li><li>Can integrate AI-based recommendations later</li></ul></div>
   </section>
 </main>
}


function PhotoPage({title, items, image}){return <main className="page"><section className="photoPageHeader"><div><h1>{title}</h1><p className="lead">Professional ESG module with visual presentation content for MCA college submission.</p></div><img src={img(image)} alt={title}/></section><div className="gridList">{items.map((item,idx)=><div className="card" key={idx}><span className="num">{idx+1}</span><p>{item}</p></div>)}</div></main>}
