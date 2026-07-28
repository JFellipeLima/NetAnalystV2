/**
 * UserRepository - Adapter for User persistence using Prisma
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { UserEntity } from "../../domain/entities/User.js";
import type { DomainEntity } from "../../domain/entities/Domain.js";
export declare class UserRepository implements IUserRepository {
    findAll(): Promise<UserEntity[]>;
    findByEmail(email: string): Promise<UserEntity | null>;
    findById(id: number): Promise<UserEntity | null>;
    create(user: Omit<UserEntity, "id" | "createdAt">): Promise<UserEntity>;
    update(id: number, user: Partial<UserEntity>): Promise<UserEntity>;
    delete(id: number): Promise<void>;
    findUserDomains(userId: number): Promise<any[]>;
    findUserDomainEntities(userId: number): Promise<DomainEntity[]>;
    private mapToDomainEntity;
    findOwnersByDomain(domainId: number): Promise<UserEntity[]>;
    addDomainToUser(userId: number, domainId: number): Promise<void>;
    removeDomainFromUser(userId: number, domainId: number): Promise<void>;
    /**
     * Map database model to domain entity
     */
    private mapToDomain;
}
//# sourceMappingURL=UserRepository.d.ts.map