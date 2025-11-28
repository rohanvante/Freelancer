// src/config/db.js
const mongoose = require("mongoose");

/**
 * Two-DB connector:
 * - Primary DB (default mongoose connection) -> MONGO_URI (auth / users)
 * - Secondary DB (separate connection) -> DATABASE_URL (jobs / freelancer)
 *
 * Exports:
 *  - connectDB(): Promise<{ primary: mongoose.Connection|null, secondary: mongoose.Connection|null }>
 *  - getModel(connName, modelName, schema)
 *  - getPrimary(), getSecondary()
 */

let secondaryConn = null;
let primaryReady = false;
let secondaryReady = false;

// Minimal options for modern Mongoose (no deprecated flags)
const DEFAULT_OPTIONS = {
  // add authSource, replicaSet, ssl, poolSize, etc. here only if you need them
};

async function connectDB(opts = {}) {
  const primaryUri = process.env.MONGO_URI || null;       // e.g. mongodb://localhost:27017/dahdb
  const secondaryUri = process.env.DATABASE_URL || null; // e.g. mongodb://localhost:27017/freelancer
  const options = { ...(opts.mongooseOptions || {}), ...DEFAULT_OPTIONS };

  if (!primaryUri && !secondaryUri) {
    console.warn("No DB URIs provided. Set MONGO_URI and/or DATABASE_URL in env.");
    return { primary: null, secondary: null };
  }

  // PRIMARY (default connection)
  if (primaryUri) {
    try {
      await mongoose.connect(primaryUri, options);
      primaryReady = true;
      console.log("✅ Primary MongoDB connected (default connection)");
    } catch (err) {
      primaryReady = false;
      console.error("❌ Primary MongoDB connection error:", err.message || err);
      throw err; // fail startup (recommended for auth DB)
    }
  } else {
    console.warn("MONGO_URI not set — primary DB skipped.");
  }

  // SECONDARY (separate connection)
  if (secondaryUri) {
    try {
      secondaryConn = mongoose.createConnection(secondaryUri, options);

      await new Promise((resolve) => {
        secondaryConn.once("open", () => {
          secondaryReady = true;
          console.log("✅ Secondary MongoDB connected (separate connection)");
          resolve();
        });
        secondaryConn.on("error", (err) => {
          secondaryReady = false;
          console.error("❌ Secondary MongoDB connection error:", err.message || err);
          // continue without secondary instead of throwing
          resolve();
        });
      });
    } catch (err) {
      console.error("❌ Secondary connection setup error:", err);
      secondaryConn = null;
      secondaryReady = false;
    }
  } else {
    console.log("DATABASE_URL not set — secondary DB skipped.");
  }

  return { primary: mongoose.connection, secondary: secondaryConn };
}

/* getModel helper */
function getModel(connName = "primary", modelName, schema) {
  if (!modelName || !schema) throw new Error("getModel requires (connName, modelName, schema)");

  if (connName === "primary") {
    if (mongoose.models[modelName]) return mongoose.model(modelName);
    return mongoose.model(modelName, schema);
  }

  if (connName === "secondary") {
    if (!secondaryConn) throw new Error("Secondary connection not initialized. Call connectDB() and ensure DATABASE_URL is set.");
    if (secondaryConn.models[modelName]) return secondaryConn.model(modelName);
    return secondaryConn.model(modelName, schema);
  }

  throw new Error("connName must be 'primary' or 'secondary'");
}

function getPrimary() {
  return mongoose.connection;
}
function getSecondary() {
  return secondaryConn;
}

// Exports (module itself is connectDB for compatibility)
module.exports = connectDB;
module.exports.connectDB = connectDB;
module.exports.getModel = getModel;
module.exports.getPrimary = getPrimary;
module.exports.getSecondary = getSecondary;
module.exports._internal = {
  isPrimaryReady: () => primaryReady,
  isSecondaryReady: () => secondaryReady,
};
