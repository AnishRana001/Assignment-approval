const { Router } = require("express");
const path = require("path");

const adminController = require("../Controllers/admincontroller");
const adminDepartment = require("../Controllers/adminDepartment");
const deptStats = require("../Controllers/departmentStatsController");
const userController = require("../Controllers/userController");

const adminRouter = Router();

/* ======================================================
   ADMIN LOGIN
====================================================== */
adminRouter.get("/", adminController.adminLoginGet);
adminRouter.post("/", adminController.adminLoginPost);

/* ======================================================
   ADMIN DASHBOARD
====================================================== */
adminRouter.get("/admindashboard", adminController.admindashboardGet);

/* ======================================================
   CREATE DEPARTMENT
====================================================== */
adminRouter.get("/department", adminDepartment.adminDepartmentGet);
adminRouter.post("/department", adminDepartment.adminDepartmentPost);

/* ======================================================
   DEPARTMENT LIST & APIs
====================================================== */
adminRouter.get("/departments/count", deptStats.getDepartmentCount);
adminRouter.get("/departments", deptStats.getAllDepartments);
adminRouter.get("/departments/api", deptStats.getAllDepartmentsAPI);
adminRouter.get("/departments/list", deptStats.getDepartmentList);
adminRouter.put("/departments/:id", deptStats.updateDepartment);
adminRouter.delete("/departments/:id", deptStats.deleteDepartment);

/* ======================================================
   CREATE USER (Form + POST)
====================================================== */
adminRouter.get("/createuser", userController.createUserGet);
adminRouter.post("/createuser", userController.createUserPost);

/* ======================================================
   USERS LIST PAGE + API
====================================================== */
adminRouter.get("/users", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/users.html"));
});

// API for pagination + filters
adminRouter.get("/users/api", userController.getAllUsersAPI);

// Delete user
adminRouter.delete("/users/:id", userController.deleteUser);

module.exports = adminRouter;
