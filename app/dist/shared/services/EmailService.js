/**
 * EmailService - Service for sending emails
 */
import nodemailer from "nodemailer";
export class EmailService {
    transporter = null;
    constructor() {
        this.initializeTransporter();
    }
    initializeTransporter() {
        const emailUser = process.env.EMAIL_USER;
        const emailPassword = process.env.KEY_EMAIL;
        const emailHost = process.env.EMAIL_HOST || "smtp.gmail.com";
        const emailPort = parseInt(process.env.EMAIL_PORT || "587");
        if (emailUser && emailPassword) {
            this.transporter = nodemailer.createTransport({
                host: emailHost,
                port: emailPort,
                secure: emailPort === 465,
                auth: {
                    user: emailUser,
                    pass: emailPassword,
                },
            });
        }
        else {
            console.warn("Email service not configured. Set EMAIL_USER and EMAIL_PASSWORD env vars.");
        }
    }
    async sendEmail(options) {
        if (!this.transporter) {
            throw new Error("Email service is not configured");
        }
        try {
            await this.transporter.sendMail({
                from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
                to: options.to,
                subject: options.subject,
                html: options.html,
            });
        }
        catch (error) {
            console.error("Error sending email:", error);
            throw new Error("Failed to send email");
        }
    }
    async SendWelcomeEmail(email, name) {
        const html = `
    <h2>Welcome, ${name}!</h2>
    <p>Thank you for signing up for NetAnalyst. We're excited to have you on board!</p>
    <p>To get more information about the application, please read our <a href="https://netanalyst.com/docs">documentation</a>.</p>
    <hr>
    <p>This is an automated welcome email from NetAnalyst</p>
    `;
        await this.sendEmail({
            to: email,
            subject: "Welcome to NetAnalyst",
            html
        });
    }
    async sendAlertEmail(email, domainUrl, statusCode, message) {
        const html = `
      <h2>Domain Alert - ${domainUrl}</h2>
      <p><strong>Status Code:</strong> ${statusCode}</p>
      <p><strong>Message:</strong> ${message}</p>
      <p><strong>Time:</strong> ${new Date().toISOString()}</p>
      <hr>
      <p>This is an automated alert from NetAnalyst</p>
    `;
        await this.sendEmail({
            to: email,
            subject: `🚨 Alert: ${domainUrl} - Status ${statusCode}`,
            html,
        });
    }
    async sendTestEmail(email) {
        const html = `
      <h2>Welcome to NetAnalyst</h2>
      <p>This is a test email from NetAnalyst monitoring system.</p>
      <p>If you received this, your email configuration is working correctly!</p>
    `;
        await this.sendEmail({
            to: email,
            subject: "NetAnalyst - Test Email",
            html,
        });
    }
}
//# sourceMappingURL=EmailService.js.map