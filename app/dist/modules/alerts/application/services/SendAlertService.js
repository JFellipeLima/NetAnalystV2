/**
 * SendAlertService - Use case for sending alerts via email
 */
import { EmailService } from "../../../../shared/services/EmailService.js";
import { Errors } from "../../../../shared/errors/AppError.js";
export class SendAlertService {
    alertRepository;
    userRepository;
    emailService = new EmailService();
    constructor(alertRepository, userRepository) {
        this.alertRepository = alertRepository;
        this.userRepository = userRepository;
    }
    async execute(request) {
        // Get user to get email
        const user = await this.userRepository.findById(request.userId);
        if (!user) {
            throw Errors.notFound("User not found");
        }
        // Create alert in database
        const alert = await this.alertRepository.create({
            domainId: request.domainId,
            userId: request.userId,
            type: request.type,
            message: request.message,
            status: "pending",
            createdAt: new Date(),
        });
        // Send email alert
        try {
            await this.emailService.sendAlertEmail(user.email, request.domainUrl, request.statusCode, request.message);
            return await this.alertRepository.updateStatus(alert.id, "sent");
        }
        catch (error) {
            console.error("Failed to send alert email:", error);
            // Continue even if email fails - alert stays pending in DB
            return alert;
        }
    }
}
//# sourceMappingURL=SendAlertService.js.map