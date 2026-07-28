/**
 * CreateUserService - Use case for creating users
 */
import bcrypt from "bcrypt";
import { Errors } from "../../../../shared/errors/AppError.js";
import { EmailService } from "../../../../shared/services/EmailService.js";
const SALT_ROUNDS = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export class CreateUserService {
    userRepository;
    MailService;
    constructor(userRepository, MailService) {
        this.userRepository = userRepository;
        this.MailService = MailService;
        this.MailService = new EmailService();
    }
    async execute(request) {
        // Validate email
        if (!EMAIL_REGEX.test(request.email)) {
            throw Errors.badRequest("Invalid email");
        }
        // Validate required fields
        if (!request.name || !request.passkey) {
            throw Errors.badRequest("Invalid user values");
        }
        // Check if user already exists
        const existingUser = await this.userRepository.findByEmail(request.email);
        if (existingUser) {
            throw Errors.conflict("User already exists");
        }
        // Hash password before persisting
        const hashedPasskey = await bcrypt.hash(request.passkey, SALT_ROUNDS);
        // Create user
        const user = await this.userRepository.create({
            name: request.name,
            email: request.email,
            passkey: hashedPasskey,
            active: true,
        });
        await this.MailService.SendWelcomeEmail(user.email, user.name);
        // Return user response DTO
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            active: user.active,
            createdAt: user.createdAt,
        };
    }
}
//# sourceMappingURL=CreateUserService.js.map