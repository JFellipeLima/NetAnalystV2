/**
 * LoginService - Use case for user login
 */
import type { AuthenticationService } from "./AuthenticationService.js";
interface LoginRequestDTO {
    email: string;
    passkey: string;
}
interface LoginResponseDTO {
    token: string;
    email: string;
    name: string;
}
export declare class LoginService {
    private authenticationService;
    constructor(authenticationService: AuthenticationService);
    execute(request: LoginRequestDTO): Promise<LoginResponseDTO>;
}
export {};
//# sourceMappingURL=LoginService.d.ts.map