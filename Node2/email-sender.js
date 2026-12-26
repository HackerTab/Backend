const nodemailer = require("nodemailer");

async function sendSelfEmail() {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
        user: process.env.EMAIL_USER || "your-email@example.com",
        pass: process.env.EMAIL_PASS || "your-app-password",
        },
    });

    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER || "your-email@example.com",
        to: process.env.EMAIL_USER || "your-email@example.com",
        subject: "Node.js Checkpoint Test",
        text: "Hello from Nodemailer!",
    });

    console.log("Email sent:", info.messageId);
}

sendSelfEmail().catch(console.error);