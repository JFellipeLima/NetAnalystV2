/**
 * DeleteUserService - Use case for deleting a user
 */
import { Errors } from "../../../../shared/errors/AppError.js";
export class DeleteUserService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(email) {
        // Get user first
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw Errors.notFound("User not found");
        }
        // Delete user
        await this.userRepository.delete(user.id);
    }
}
//# sourceMappingURL=DeleteUserService.js.map