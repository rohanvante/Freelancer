// src/app.js
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // connectDB function (module exports connectDB as default)
const appRoutes = require("./routes"); // existing routes/index.js
const errorHandler = require("./middleware/errorHandler"); // your error handler

const app = express();

// --- Start DB connection asynchronously and attach to app when ready ---
(async function initDB() {
  try {
    // connectDB() returns { primary, secondary } (or throws on primary failure)
    const connections = await connectDB();
    // store connections on app.locals so other modules/middlewares can use them
    app.locals.db = connections;
    console.log("connectDB finished — connections stored on app.locals.db");
  } catch (err) {
    // If primary DB failed and connectDB threw, log and continue (you may choose to exit instead)
    console.error("connectDB error (continuing):", err && err.message ? err.message : err);
    // Ensure app.locals.db exists (nulls) so code referencing it won't crash
    app.locals.db = { primary: null, secondary: null };
  }
})();

// --- Express middleware ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// --- Routes ---
app.use("/api", appRoutes);

// --- Error handler (must be last) ---
app.use(errorHandler);

module.exports = app;
