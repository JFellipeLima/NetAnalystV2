/**
 * AuthenticationService - Use case for user authentication
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { UserEntity } from "../../domain/entities/User.js";
interface AuthPayload {
    userId: number;
    email: string;
}
export interface AuthResult {
    token: string;
    user: UserEntity;
}
export declare class AuthenticationService {
    private userRepository;
    private jwtSecret;
    private jwtExpiry;
    constructor(userRepository: IUserRepository);
    /**
     * Authenticate user with email and passkey
     */
    authenticate(email: string, passkey: string): Promise<AuthResult>;
    /**
     * Verify and decode JWT token
     */
    verifyToken(token: string): AuthPayload;
    /**
     * Decode token without verification (for debugging)
     */
    decodeToken(token: string): AuthPayload;
}
export {};
//# sourceMappingURL=AuthenticationService.d.ts.map