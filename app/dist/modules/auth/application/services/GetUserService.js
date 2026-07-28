/**
 * GetUserService - Use case for retrieving user by email
 */
import { Errors } from "../../../../shared/errors/AppError.js";
export class GetUserService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(email) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw Errors.notFound("User not found");
        }
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            active: user.active,
            createdAt: user.createdAt,
        };
    }
}
//# sourceMappingURL=GetUserService.js.map