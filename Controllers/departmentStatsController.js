const Department = require("../Models/Department");


// ================================
// RETURN TOTAL COUNT OF DEPARTMENTS
// ================================
exports.getDepartmentCount = async (req, res) => {
    try {
        const count = await Department.countDocuments();
        res.json({ total: count });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ================================
// RETURN ALL DEPARTMENTS (NO PAGINATION) — OLD METHOD
// ================================
exports.getAllDepartments = async (req, res) => {
    try {
        const departments = await Department.find();
        res.json(departments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ================================
// NEW API — PAGINATION (10 per page)
// ================================
exports.getAllDepartmentsAPI = async (req, res) => {
    try {
        const limit = 10;  // 10 rows per page
        const page = parseInt(req.query.page) || 1;
        const skip = (page - 1) * limit;

        // fetch departments with pagination
        const departments = await Department.find()
            .skip(skip)
            .limit(limit)
            .lean(); 

        const totalDepartments = await Department.countDocuments();
        const totalPages = Math.ceil(totalDepartments / limit);

        res.json({
            success: true,
            page,
            limit,
            totalDepartments,
            totalPages,
            departments
        });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// UPDATE DEPARTMENT
exports.updateDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, address } = req.body;

        const updatedDept = await Department.findByIdAndUpdate(
            id,
            { name, type, address },
            { new: true }   // returns updated document
        );

        res.json({ success: true, department: updatedDept });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};



// Delete department
module.exports.deleteDepartment = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedDept = await Department.findByIdAndDelete(id);

        if (!deletedDept) {
            return res.status(404).json({ error: "Department not found" });
        }

        res.json({ success: true, message: "Department deleted successfully" });

    } catch (err) {
        console.error("Delete error:", err);
        res.status(500).json({ error: "Server error while deleting department" });
    }
};

module.exports.getDepartmentList = async (req, res) => {
    const departments = await Department.find().lean();
    res.json(departments);
};
