/**
 * IUserRepository - Port for User persistence
 */
import type { UserEntity } from "../entities/User.js";
import type { DomainEntity } from "../entities/Domain.js";
export interface IUserRepository {
    /**
     * Get all users
     */
    findAll(): Promise<UserEntity[]>;
    /**
     * Get user by email
     */
    findByEmail(email: string): Promise<UserEntity | null>;
    /**
     * Get user by ID
     */
    findById(id: number): Promise<UserEntity | null>;
    /**
     * Create a new user
     */
    create(user: Omit<UserEntity, "id" | "createdAt">): Promise<UserEntity>;
    /**
     * Update user
     */
    update(id: number, user: Partial<UserEntity>): Promise<UserEntity>;
    /**
     * Delete user
     */
    delete(id: number): Promise<void>;
    /**
     * Get user domains
     */
    findUserDomains(userId: number): Promise<any[]>;
    /**
     * Get user domains as domain entities (with id, url, active)
     */
    findUserDomainEntities(userId: number): Promise<DomainEntity[]>;
    /**
     * Get all users that own a given domain
     */
    findOwnersByDomain(domainId: number): Promise<UserEntity[]>;
    /**
     * Add domain to user
     */
    addDomainToUser(userId: number, domainId: number): Promise<void>;
    /**
     * Remove domain from user
     */
    removeDomainFromUser(userId: number, domainId: number): Promise<void>;
}
//# sourceMappingURL=IUserRepository.d.ts.map