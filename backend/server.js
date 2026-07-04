const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const crudRoutes = require('./routes/crudRoutes');
const advancedRoutes = require('./routes/advancedRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'ESG Analysis API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api', crudRoutes);
app.use('/api', advancedRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
