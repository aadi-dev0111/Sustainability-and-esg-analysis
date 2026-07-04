const express = require('express');
const pool = require('../config/db');
const { auth, adminOnly } = require('../middleware');

const router = express.Router();

const tableMap = {
  company: { table: 'companies', fields: ['company_name','industry_sector','market_position','business_segments','description'] },
  environment: { table: 'environmental_data', fields: ['company_id','emission_target','renewable_energy','water_conservation','waste_management','circular_economy','net_zero_target'] },
  social: { table: 'social_data', fields: ['company_id','employee_welfare','diversity','community_development','health_safety','supply_chain_ethics','stakeholder_engagement'] },
  governance: { table: 'governance_data', fields: ['company_id','board_composition','executive_compensation','risk_management','compliance_ethics','transparency_disclosure','anti_corruption_policy'] },
  ratings: { table: 'esg_ratings', fields: ['company_id','msci_rating','sustainalytics_rating','sp_global_score','awards','recognition'] },
  challenges: { table: 'challenges_opportunities', fields: ['company_id','challenges','opportunities'] },
  'future-strategy': { table: 'future_strategy', fields: ['company_id','net_zero_plan','green_energy_plan','technology_plan','collaboration_plan','sustainable_growth_plan'] },
  reports: { table: 'reports', fields: ['company_id','title','summary'] }
};

function cfg(module) { return tableMap[module]; }

router.get('/:module', async (req, res) => {
  try {
    const c = cfg(req.params.module);
    if (!c) return res.status(404).json({ message: 'Invalid module' });
    const [rows] = await pool.query(`SELECT * FROM ${c.table} ORDER BY id DESC`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Fetch failed', error: err.message });
  }
});

router.get('/:module/:id', async (req, res) => {
  try {
    const c = cfg(req.params.module);
    if (!c) return res.status(404).json({ message: 'Invalid module' });
    const [rows] = await pool.query(`SELECT * FROM ${c.table} WHERE id=?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Record not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Fetch failed', error: err.message });
  }
});

router.post('/:module', auth, adminOnly, async (req, res) => {
  try {
    const c = cfg(req.params.module);
    if (!c) return res.status(404).json({ message: 'Invalid module' });
    const values = c.fields.map(f => req.body[f] ?? '');
    if (values.some(v => v === '' || v === null || v === undefined)) return res.status(400).json({ message: 'All fields are required' });
    const placeholders = c.fields.map(() => '?').join(',');
    const [result] = await pool.query(`INSERT INTO ${c.table} (${c.fields.join(',')}) VALUES (${placeholders})`, values);
    res.status(201).json({ message: 'Record added successfully', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Insert failed', error: err.message });
  }
});

router.put('/:module/:id', auth, adminOnly, async (req, res) => {
  try {
    const c = cfg(req.params.module);
    if (!c) return res.status(404).json({ message: 'Invalid module' });
    const values = c.fields.map(f => req.body[f] ?? '');
    if (values.some(v => v === '' || v === null || v === undefined)) return res.status(400).json({ message: 'All fields are required' });
    const setSql = c.fields.map(f => `${f}=?`).join(',');
    await pool.query(`UPDATE ${c.table} SET ${setSql} WHERE id=?`, [...values, req.params.id]);
    res.json({ message: 'Record updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
});

router.delete('/:module/:id', auth, adminOnly, async (req, res) => {
  try {
    const c = cfg(req.params.module);
    if (!c) return res.status(404).json({ message: 'Invalid module' });
    await pool.query(`DELETE FROM ${c.table} WHERE id=?`, [req.params.id]);
    res.json({ message: 'Record deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed', error: err.message });
  }
});

module.exports = router;
