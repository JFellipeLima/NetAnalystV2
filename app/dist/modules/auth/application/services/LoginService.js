/**
 * LoginService - Use case for user login
 */
export class LoginService {
    authenticationService;
    constructor(authenticationService) {
        this.authenticationService = authenticationService;
    }
    async execute(request) {
        const { token, user } = await this.authenticationService.authenticate(request.email, request.passkey);
        return {
            token,
            email: user.email,
            name: user.name,
        };
    }
}
//# sourceMappingURL=LoginService.js.map