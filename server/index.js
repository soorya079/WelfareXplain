
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
const schemesRoutes = require('./routes/schemes');
const eligibilityRoutes = require('./routes/eligibility');
const chatRoutes = require('./routes/chat');
const verificationRoutes = require('./routes/verification');
const openDataRoutes = require('./routes/openData');
const { startMonitoring } = require('./services/schemeMonitor');

app.use('/api/schemes', schemesRoutes);
app.use('/api/eligibility', eligibilityRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/verify-link', verificationRoutes);
app.use('/api/opendata', openDataRoutes);

// Start Background Tasks
// Check schemes every 12 hours (43200000 ms) to be polite to gov servers
startMonitoring(43200000);

app.get('/', (req, res) => {
  res.send('WelfareXplain API is running');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
