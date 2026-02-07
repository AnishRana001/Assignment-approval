const path = require('path');
const Department = require('../Models/Department'); 

// ===============================
// SHOW CREATE DEPARTMENT PAGE
// ===============================
module.exports.adminDepartmentGet = (req,res)=>{
     res.sendFile(path.join(__dirname, '../public/createDepartment.html'))
}


// ===============================
// CREATE NEW DEPARTMENT
// ===============================
module.exports.adminDepartmentPost = async (req,res)=>{
    
    const { name, type, address } = req.body;
    console.log(name + " " + type + " " + address);

    try {
        const newDepartment = new Department({
            name,
            type,
            address
        });

        await newDepartment.save();
        console.log('Department saved successfully:', newDepartment);

        res.redirect('/admindashboard');

    } catch (err) {
        console.error('Error saving department:', err);

        let errorMessage = "Failed to create department.";
        if (err.code === 11000) { 
            errorMessage = "A department with this name already exists.";
        } else if (err.name === 'ValidationError') {
            errorMessage = Object.values(err.errors).map(val => val.message).join(', ');
        }

        res.status(400).send(`
            <h1>Error Creating Department</h1>
            <p>${errorMessage}</p>
            <a href="/department">Go Back to Create Department</a>
        `);
    }
}



// ===============================
// UPDATE DEPARTMENT (EDIT)
// ===============================
module.exports.updateDepartment = async (req, res) => {
    try {
        const updated = await Department.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                type: req.body.type,
                address: req.body.address
            },
            { new: true }   // return updated doc
        );

        if (!updated) {
            return res.status(404).json({ success: false, message: "Department not found" });
        }

        res.json({ success: true, department: updated });

    } catch (err) {
        console.error("UPDATE ERROR:", err);
        res.status(500).json({ success: false, error: err.message });
    }
};
