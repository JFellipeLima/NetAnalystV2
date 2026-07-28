/**
 * AuthenticationService - Use case for user authentication
 */
import bcrypt from "bcrypt";
import jwt, {} from "jsonwebtoken";
import { Errors } from "../../../../shared/errors/AppError.js";
export class AuthenticationService {
    userRepository;
    jwtSecret;
    jwtExpiry = "24h";
    constructor(userRepository) {
        this.userRepository = userRepository;
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            if (process.env.NODE_ENV === "production") {
                throw new Error("JWT_SECRET environment variable is required in production");
            }
            console.warn("JWT_SECRET is not set. Using an insecure development fallback secret.");
            this.jwtSecret = "your-secret-key-change-in-production";
        }
        else {
            this.jwtSecret = secret;
        }
    }
    /**
     * Authenticate user with email and passkey
     */
    async authenticate(email, passkey) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw Errors.unauthorized("Invalid credentials");
        }
        const passkeyMatches = await bcrypt.compare(passkey, user.passkey);
        if (!passkeyMatches) {
            throw Errors.unauthorized("Invalid credentials");
        }
        if (!user.active) {
            throw Errors.forbidden("User is inactive");
        }
        const options = {
            expiresIn: this.jwtExpiry
        };
        const token = jwt.sign({
            userId: user.id,
            email: user.email,
        }, this.jwtSecret, options);
        return { token, user };
    }
    /**
     * Verify and decode JWT token
     */
    verifyToken(token) {
        try {
            const decoded = jwt.verify(token, this.jwtSecret);
            return decoded;
        }
        catch {
            throw Errors.unauthorized("Invalid or expired token");
        }
    }
    /**
     * Decode token without verification (for debugging)
     */
    decodeToken(token) {
        const decoded = jwt.decode(token);
        if (!decoded) {
            throw Errors.badRequest("Invalid token format");
        }
        return decoded;
    }
}
//# sourceMappingURL=AuthenticationService.js.map