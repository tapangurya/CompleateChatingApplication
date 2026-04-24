const nodemailer = require("nodemailer");
const EMAIL_TEMPLATES = require("../constants/emailTemplates");
const AppError = require("../utils/appError");

class EmailService {
  constructor() {
    this.transporter = null;
  }

  _createTransporter() {
    if (!this.transporter) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    }
    return this.transporter;
  }

  sendEmail = async ({ to, subject, html }) => {
    try {
      const transporter = this._createTransporter();

      const info = await transporter.sendMail({
        from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
        to,
        subject,
        html,
      });

      console.log(`📧 Email sent: ${info.messageId}`);
      return info;
    } catch (err) {
      console.error("SMTP error:", err);
      throw new AppError("Failed to send email: " + err.message, 500);
    }
  };

  sendOtpEmail = async (email, code, purpose) => {
    const template = EMAIL_TEMPLATES[purpose];

    if (!template) {
      throw new AppError(`Invalid email purpose: ${purpose}`, 400);
    }

    return this.sendEmail({
      to: email,
      subject: template.subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">${template.title}</h2>
          <p style="font-size: 16px;">Your verification code is:</p>
          <div style="background-color: #f4f4f4; padding: 20px; text-align: center; border-radius: 5px; margin: 20px 0;">
            <span style="font-size: 32px; font-weight: bold; color: #007bff; letter-spacing: 5px;">${code}</span>
          </div>
          <p style="color: #666;">This code expires in 10 minutes.</p>
          <p style="color: #999; font-size: 12px; margin-top: 30px;">If you didn't request this code, please ignore this email.</p>
        </div>
      `,
    });
  };
}

module.exports = new EmailService();
