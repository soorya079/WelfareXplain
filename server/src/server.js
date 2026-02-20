require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 4000;

const uploadsDir = path.join(__dirname, '..', 'uploads', 'resumes');
fs.mkdirSync(uploadsDir, { recursive: true });

connectDB()
  .then(() => {
    const server = http.createServer(app);
    server.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Failed to connect to DB', err);
    process.exit(1);
  });

