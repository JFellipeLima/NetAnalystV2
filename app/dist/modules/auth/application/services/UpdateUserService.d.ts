/**
 * UpdateUserService - Use case for updating user data
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { UpdateUserDTO, UserResponseDTO } from "../dtos/AuthDTOs.js";
export declare class UpdateUserService {
    private userRepository;
    constructor(userRepository: IUserRepository);
    execute(email: string, data: UpdateUserDTO): Promise<UserResponseDTO>;
}
//# sourceMappingURL=UpdateUserService.d.ts.map