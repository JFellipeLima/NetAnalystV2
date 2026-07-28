/**
 * User Entity - Core domain entity for user management
 */
export interface UserEntity {
    id: number;
    name: string;
    email: string;
    passkey: string;
    active: boolean;
    createdAt: Date;
}
export declare class User implements UserEntity {
    id: number;
    name: string;
    email: string;
    passkey: string;
    active: boolean;
    createdAt: Date;
    constructor(user: UserEntity);
    /**
     * Check if user is active
     */
    isActive(): boolean;
    /**
     * Deactivate user
     */
    deactivate(): void;
}
//# sourceMappingURL=User.d.ts.map