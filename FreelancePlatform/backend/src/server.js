// backend/src/server.js
console.log('Server: Starting application...');
const app = require('./app');
console.log('Server: app imported.');
const dotenv = require('dotenv');
console.log('Server: dotenv imported.');

dotenv.config();
console.log('Server: .env loaded.');

const PORT = process.env.PORT || 5000;
console.log(`Server: Attempting to listen on port ${PORT}`);

app.listen(PORT, () => {
  console.log(`Server: Successfully listening on port ${PORT}`);
  console.log(`Access backend at http://localhost:${PORT}`);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});
