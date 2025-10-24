/**
 * DevOps Git Project - Sample Application
 * Demonstrates version control with Git
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'DevOps Git Project API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime()
  });
});

app.get('/version', (req, res) => {
  res.json({
    version: '1.0.0',
    git_branch: process.env.GIT_BRANCH || 'main',
    last_commit: process.env.GIT_COMMIT || 'unknown'
  });
});

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

module.exports = app;