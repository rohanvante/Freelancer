// backend/src/server.js
require('dotenv').config();

const app = require('./app'); // <-- correct path when this file is inside src/
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
