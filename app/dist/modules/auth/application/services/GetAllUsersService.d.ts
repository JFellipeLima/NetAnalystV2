/**
 * GetAllUsersService - Use case for retrieving all users
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { UserResponseDTO } from "../dtos/AuthDTOs.js";
export declare class GetAllUsersService {
    private userRepository;
    constructor(userRepository: IUserRepository);
    execute(): Promise<UserResponseDTO[]>;
}
//# sourceMappingURL=GetAllUsersService.d.ts.map