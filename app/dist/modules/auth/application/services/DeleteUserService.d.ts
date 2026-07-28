/**
 * DeleteUserService - Use case for deleting a user
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
export declare class DeleteUserService {
    private userRepository;
    constructor(userRepository: IUserRepository);
    execute(email: string): Promise<void>;
}
//# sourceMappingURL=DeleteUserService.d.ts.map