import nodemailer from "nodemailer";

const sendEmail = (userEmail) =>{
    try {
        const transporter = nodemailer.createTransport({
            host:process.env.MAIL_HOST,
            port:process.env.MAIL_PORT,
            auth:{
                user:process.env.MAIL_USERNAME,
                pass:process.env.MAIL_PASSWORD,
            },
        });
        const mailOptions = {
            from:process.env.ADMIN_EMAIL,
            to:userEmail,
            subject:"Registration Email",
            text:"Thank you for registrating on our site!!",
        };

        transporter.sendMail(mailOptions,(err,info) =>{
            if(err){
                console.log(err.message);
            }
            console.log(`Email sent: ${info.response}`);
        });
    } catch (err) {
        console.log(err.message);
    }
};

export {sendEmail};