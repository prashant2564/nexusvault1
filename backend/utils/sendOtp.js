import nodemailer from 'nodemailer';
import twilio from 'twilio';

// Use console mock if credentials are not fully provided
const isEmailConfigured = process.env.SMTP_USER && process.env.SMTP_PASS;
const isSmsConfigured = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER;

export const sendEmailOtp = async (email, otp) => {
    if (isEmailConfigured) {
        try {
            const transporter = nodemailer.createTransport({
                service: 'gmail', // You can change this to your SMTP service
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });

            const mailOptions = {
                from: process.env.SMTP_USER,
                to: email,
                subject: 'NexusVault - Verify Your Account',
                html: `
                    <h2>Welcome to NexusVault!</h2>
                    <p>Your 6-digit verification code is:</p>
                    <h1 style="color: #f97316; letter-spacing: 5px;">${otp}</h1>
                    <p>This code will expire in 10 minutes.</p>
                `,
            };

            await transporter.sendMail(mailOptions);
            console.log(`Email OTP sent to ${email}`);
        } catch (error) {
            console.error('Error sending email OTP:', error);
        }
    } else {
        // MOCK MODE
        console.log(`[MOCK EMAIL] OTP for ${email} is: ${otp}`);
    }
};

export const sendSmsOtp = async (phone, otp) => {
    if (isSmsConfigured) {
        try {
            const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
            await client.messages.create({
                body: `Your NexusVault verification code is: ${otp}. Valid for 10 minutes.`,
                from: process.env.TWILIO_PHONE_NUMBER,
                to: phone,
            });
            console.log(`SMS OTP sent to ${phone}`);
        } catch (error) {
            console.error('Error sending SMS OTP:', error);
        }
    } else {
        // MOCK MODE
        console.log(`[MOCK SMS] OTP for ${phone} is: ${otp}`);
    }
};
