/**
 * GetUserService - Use case for retrieving user by email
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { UserResponseDTO } from "../dtos/AuthDTOs.js";
export declare class GetUserService {
    private userRepository;
    constructor(userRepository: IUserRepository);
    execute(email: string): Promise<UserResponseDTO>;
}
//# sourceMappingURL=GetUserService.d.ts.map