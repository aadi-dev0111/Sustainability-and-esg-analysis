import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function ChartBox(){
  const data = [
    { name: 'Emission Target', value: 50 },
    { name: 'Renewable Energy', value: 36 },
    { name: 'Water Saving', value: 28 },
    { name: 'Waste Recycled', value: 95 }
  ];
  return <div className="chartGrid">
    <div className="chartCard"><h3>Environmental Performance</h3><ResponsiveContainer width="100%" height={260}><BarChart data={data}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" /></BarChart></ResponsiveContainer></div>
    <div className="chartCard"><h3>ESG Focus Distribution</h3><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={[{name:'Environmental',value:40},{name:'Social',value:30},{name:'Governance',value:30}]} dataKey="value" outerRadius={90} label>{[0,1,2].map(i => <Cell key={i}/>)}</Pie></PieChart></ResponsiveContainer></div>
  </div>
}
