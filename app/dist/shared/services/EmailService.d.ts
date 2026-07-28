/**
 * EmailService - Service for sending emails
 */
interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}
export declare class EmailService {
    private transporter;
    constructor();
    private initializeTransporter;
    sendEmail(options: EmailOptions): Promise<void>;
    SendWelcomeEmail(email: string, name: string): Promise<void>;
    sendAlertEmail(email: string, domainUrl: string, statusCode: number, message: string): Promise<void>;
    sendTestEmail(email: string): Promise<void>;
}
export {};
//# sourceMappingURL=EmailService.d.ts.map