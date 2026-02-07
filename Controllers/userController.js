const path = require("path");
const User = require("../Models/User");
const Department = require("../Models/Department");
const bcrypt = require("bcrypt");

// ===========================================
// SHOW CREATE USER FORM
// ===========================================
exports.createUserGet = async (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "createUser.html"));
};

// ===========================================
// HANDLE USER CREATION
// ===========================================
exports.createUserPost = async (req, res) => {
    try {
        const { name, email, phone, role, department } = req.body;

        // Unique email check
        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).send("Email already exists");
        }

        // Generate default password
        const defaultPassword = Math.random().toString(36).slice(-8);
        const hashed = await bcrypt.hash(defaultPassword, 10);

        const newUser = new User({
            name,
            email,
            phone,
            role,
            department,
            password: hashed
        });

        await newUser.save();

        // Send email with credentials
        const { sendMessage } = require("../config/nodemailer");
        await sendMessage({
            email,
            password: defaultPassword,
            role
        });

        res.status(200).send("User created successfully");

    } catch (error) {
        console.log("Create user error:", error);
        res.status(500).send("Server error");
    }
};

// ===========================================
// GET ALL USERS (PAGINATED)
// ===========================================
exports.getAllUsersAPI = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const skip = (page - 1) * limit;

        // Populate department names
        const users = await User.aggregate([
            {
                $lookup: {
                    from: "departments",
                    localField: "department",
                    foreignField: "_id",
                    as: "departmentData"
                }
            },
            { $unwind: { path: "$departmentData", preserveNullAndEmptyArrays: true } },
            { $sort: { name: 1 } },
            { $skip: skip },
            { $limit: limit }
        ]);

        const totalUsers = await User.countDocuments();
        const totalPages = Math.ceil(totalUsers / limit);

        res.json({
            success: true,
            users,
            totalUsers,
            totalPages,
            currentPage: page
        });

    } catch (error) {
        console.log("Fetch users error:", error);
        res.status(500).json({ error: "Server error" });
    }
};

// ===========================================
// DELETE USER
// ===========================================
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await User.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.json({ success: true, message: "User deleted successfully" });

    } catch (error) {
        console.log("Delete user error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// ===========================================
// SHOW ALL USERS HTML PAGE
// ===========================================
exports.usersPageGet = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "users.html"));
};

