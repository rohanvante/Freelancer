// backend/src/app.js
const express = require('express');
const cors = require('cors');
const appRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use('/api', appRoutes);

app.use(errorHandler);

module.exports = app;
