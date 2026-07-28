/**
 * CreateUserService - Use case for creating users
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { CreateUserDTO, UserResponseDTO } from "../dtos/AuthDTOs.js";
import { EmailService } from "../../../../shared/services/EmailService.js";
export declare class CreateUserService {
    private userRepository;
    private MailService;
    constructor(userRepository: IUserRepository, MailService: EmailService);
    execute(request: CreateUserDTO): Promise<UserResponseDTO>;
}
//# sourceMappingURL=CreateUserService.d.ts.map