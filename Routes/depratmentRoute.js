const express = require("express");
const router = express.Router();
const departmentStats = require("../Controllers/departmentStatsController");

// Route to get all departments
router.get("/", departmentStats.getAllDepartments);

// Route to get department count
//router.get("/count", departmentStats.getDepartmentCount);

module.exports = router;
