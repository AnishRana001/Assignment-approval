
const path = require('path');
const jwt =  require('jsonwebtoken')


module.exports.adminLoginGet = (req,res)=>{
     res.sendFile(path.join(__dirname, '../public/login.html'))
}
module.exports.admindashboardGet = (req,res)=>{
    res.sendFile(path.join(__dirname, '../public/admindashboard.html'))
}

module.exports.adminLoginPost = (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;    

    if(username === "Admin" && password === "admin123"){

        const token = jwt.sign(
            { role: "admin", username: "Admin" },
            "MY_SECRET_KEY",        
            { expiresIn: "2h" }    
        );

        
        res.redirect( "/admindashboard");

        //res.redirect("admin/showAdminDashboard")
    }
    
    
    else{
        res.json({massege: "Invalid Credentials"})
    }
    
}