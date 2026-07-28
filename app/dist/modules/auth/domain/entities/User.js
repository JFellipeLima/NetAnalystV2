/**
 * User Entity - Core domain entity for user management
 */
export class User {
    id;
    name;
    email;
    passkey;
    active;
    createdAt;
    constructor(user) {
        this.id = user.id;
        this.name = user.name;
        this.email = user.email;
        this.passkey = user.passkey;
        this.active = user.active;
        this.createdAt = user.createdAt;
    }
    /**
     * Check if user is active
     */
    isActive() {
        return this.active;
    }
    /**
     * Deactivate user
     */
    deactivate() {
        this.active = false;
    }
}
//# sourceMappingURL=User.js.map