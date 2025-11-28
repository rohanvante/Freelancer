// backend/src/routes/adminRoutes.js
const express = require("express");
const {
  addJob,
  getAllJobs,
  deleteJob,
  updateJob,
} = require("../controllers/adminController");

const router = express.Router();

router.post("/add-job", addJob);
router.get("/jobs", getAllJobs);
router.delete("/delete/:id", deleteJob);
router.put("/update/:id", updateJob);

module.exports = router;
