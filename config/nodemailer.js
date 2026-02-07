const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "arana9625789@gmail.com",
    pass: "jsmc hque knoa qypl",
  }, 
});


module.exports.sendMessage = async ({email, password, role}) => {
    try{
        const info = await transporter.sendMail({
          from: 'arana9625789@gmail.com',
          to: email,
          subject: "Welcome to our platform",
          text: `Your account has been created successfully.
          Please log in using your email and the default password provided to you.
           username: ${email},
           password: ${password}
      
           you are signed in as a ${role}
          `,
         html: `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Account Created</title>
</head>

<body style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 0; margin: 0;">

    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8; padding: 30px 0;">
        <tr>
            <td align="center">

                <!-- Main Card -->
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:10px; padding:25px; box-shadow:0px 4px 10px rgba(0,0,0,0.1);">

                    <!-- Title -->
                    <tr>
                        <td align="center" style="padding-bottom: 10px;">
                            <h2 style="color:#333; font-size:24px; margin:0;">🎉 Your Account Has Been Created</h2>
                        </td>
                    </tr>

                    <!-- Message -->
                    <tr>
                        <td style="color:#555; font-size:15px; line-height:22px; padding:10px 20px;">
                            <p>Hello,</p>
                            <p>Your user account has been successfully created in our system.</p>
                            <p>You can now log in using the following credentials:</p>
                        </td>
                    </tr>

                    <!-- Credentials Box -->
                    <tr>
                        <td>
                            <div style="
                                background:#f0f4ff;
                                padding: 15px 20px;
                                border-left: 4px solid #3b7bff;
                                border-radius: 6px;
                                font-size: 15px;
                                color: #333;
                                margin: 10px 20px;
                            ">
                                <p style="margin:0;"><strong>Username:</strong> ${email}</p>
                                <p style="margin:0; margin-top:5px;"><strong>Password:</strong> ${password}</p>
                            </div>
                        </td>
                    </tr>

                    <!-- Instructions -->
                    <tr>
                        <td style="color:#555; font-size:15px; line-height:22px; padding:10px 20px;">
                            <p>Please keep these credentials safe.</p>
                            <p>For security reasons, we recommend changing your password after logging in.</p>
                        </td>
                    </tr>

                    <!-- Button -->
                    <tr>
                        <td align="center" style="padding:20px;">
                            <a href="https://your-login-url.com" 
                               style="
                                   background:#3b7bff;
                                   color:#fff;
                                   padding:12px 20px;
                                   text-decoration:none;
                                   border-radius:6px;
                                   font-size:16px;
                                   display:inline-block;
                               ">
                                Login Now
                            </a>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align="center" style="padding-top:20px; color:#999; font-size:13px;">
                            <p>© 2025 Your Organization. All rights reserved.</p>
                        </td>
                    </tr>

                </table>
                <!-- End Card -->

            </td>
        </tr>
    </table>

</body>
</html>
`
          
        });
        return true
    }catch(err){
        console.log(err.message)
        return false
    }

  
}