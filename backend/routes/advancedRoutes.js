const express = require('express');
const pool = require('../config/db');
const { auth, adminOnly } = require('../middleware');

const router = express.Router();

function cleanNumber(value){
  if(value === null || value === undefined) return 0;
  const match = String(value).match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

async function addAudit(userId, action, moduleName, details){
  try{
    await pool.query('INSERT INTO audit_logs(user_id, action, module_name, details) VALUES(?,?,?,?)', [userId || null, action, moduleName, details || '']);
  }catch(err){
    // Audit failure should not stop main feature
  }
}

router.get('/analytics/summary', async (req,res)=>{
  try{
    const [[companyCount]] = await pool.query('SELECT COUNT(*) total FROM companies');
    const [[reportCount]] = await pool.query('SELECT COUNT(*) total FROM reports');
    const [[feedbackCount]] = await pool.query('SELECT COUNT(*) total FROM feedback');
    const [[environment]] = await pool.query('SELECT * FROM environmental_data ORDER BY id DESC LIMIT 1');
    const [[ratings]] = await pool.query('SELECT * FROM esg_ratings ORDER BY id DESC LIMIT 1');

    const emission = cleanNumber(environment?.emission_target);
    const renewable = cleanNumber(environment?.renewable_energy);
    const water = cleanNumber(environment?.water_conservation);
    const waste = cleanNumber(environment?.waste_management);
    const score = Math.round((renewable + water + waste + emission) / 4);

    res.json({
      counts: { companies: companyCount.total, reports: reportCount.total, feedback: feedbackCount.total },
      kpis: { emission, renewable, water, waste, overallScore: score || 0 },
      rating: ratings || {},
      chart: [
        { name:'Emission Target', value: emission },
        { name:'Renewable Energy', value: renewable },
        { name:'Water Saving', value: water },
        { name:'Waste Recycled', value: waste }
      ]
    });
  }catch(err){
    res.status(500).json({message:'Analytics failed', error:err.message});
  }
});

router.get('/comparison', async (req,res)=>{
  try{
    const [rows] = await pool.query('SELECT * FROM esg_comparison ORDER BY id DESC');
    res.json(rows);
  }catch(err){
    res.status(500).json({message:'Comparison fetch failed', error:err.message});
  }
});

router.post('/comparison', auth, adminOnly, async (req,res)=>{
  try{
    const { company_name, environment_score, social_score, governance_score, remarks } = req.body;
    if(!company_name || environment_score === undefined || social_score === undefined || governance_score === undefined) return res.status(400).json({message:'All score fields are required'});
    const overall_score = Math.round((Number(environment_score)+Number(social_score)+Number(governance_score))/3);
    const [result] = await pool.query('INSERT INTO esg_comparison(company_name, environment_score, social_score, governance_score, overall_score, remarks) VALUES(?,?,?,?,?,?)', [company_name, environment_score, social_score, governance_score, overall_score, remarks || '']);
    await addAudit(req.user?.id, 'ADD', 'comparison', `Added comparison record for ${company_name}`);
    res.status(201).json({message:'Comparison record added', id:result.insertId});
  }catch(err){
    res.status(500).json({message:'Comparison insert failed', error:err.message});
  }
});

router.delete('/comparison/:id', auth, adminOnly, async(req,res)=>{
  try{
    await pool.query('DELETE FROM esg_comparison WHERE id=?', [req.params.id]);
    await addAudit(req.user?.id, 'DELETE', 'comparison', `Deleted comparison record ${req.params.id}`);
    res.json({message:'Comparison record deleted'});
  }catch(err){
    res.status(500).json({message:'Comparison delete failed', error:err.message});
  }
});

router.get('/feedback', auth, adminOnly, async(req,res)=>{
  try{
    const [rows] = await pool.query('SELECT * FROM feedback ORDER BY id DESC');
    res.json(rows);
  }catch(err){
    res.status(500).json({message:'Feedback fetch failed', error:err.message});
  }
});

router.post('/feedback', async(req,res)=>{
  try{
    const { name, email, message, rating } = req.body;
    if(!name || !email || !message) return res.status(400).json({message:'Name, email and message are required'});
    await pool.query('INSERT INTO feedback(name,email,message,rating) VALUES(?,?,?,?)', [name,email,message,rating || 5]);
    res.status(201).json({message:'Feedback submitted successfully'});
  }catch(err){
    res.status(500).json({message:'Feedback submit failed', error:err.message});
  }
});

router.get('/audit-logs', auth, adminOnly, async(req,res)=>{
  try{
    const [rows] = await pool.query(`SELECT a.*, u.name AS user_name FROM audit_logs a LEFT JOIN users u ON a.user_id=u.id ORDER BY a.id DESC LIMIT 50`);
    res.json(rows);
  }catch(err){
    res.status(500).json({message:'Audit log fetch failed', error:err.message});
  }
});


router.get('/brsr-scores', async(req,res)=>{
  try{
    const [rows] = await pool.query('SELECT * FROM brsr_scores ORDER BY id DESC');
    res.json(rows);
  }catch(err){
    res.status(500).json({message:'BRSR scores fetch failed', error:err.message});
  }
});

router.post('/brsr-scores', async(req,res)=>{
  try{
    const { company_name, framework, environmental_score, social_score, governance_score, input_data } = req.body;
    if(!company_name) return res.status(400).json({message:'Company name is required'});
    const env = Number(environmental_score) || 0;
    const social = Number(social_score) || 0;
    const gov = Number(governance_score) || 0;
    const overall_score = Math.round((env + social + gov) / 3);
    const score_band = overall_score >= 80 ? 'Excellent' : overall_score >= 65 ? 'Good' : overall_score >= 50 ? 'Average' : 'Needs Improvement';
    const [result] = await pool.query(
      'INSERT INTO brsr_scores(company_name, framework, environmental_score, social_score, governance_score, overall_score, score_band, input_data) VALUES(?,?,?,?,?,?,?,?)',
      [company_name, framework || 'BRSR', env, social, gov, overall_score, score_band, JSON.stringify(input_data || {})]
    );
    res.status(201).json({message:'BRSR/ESG score saved', id:result.insertId, overall_score, score_band});
  }catch(err){
    res.status(500).json({message:'BRSR score insert failed', error:err.message});
  }
});

module.exports = router;
