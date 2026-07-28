/**
 * DomainRepository - Adapter for Domain persistence using Prisma
 */
import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js";
import type { DomainEntity } from "../../domain/entities/Domain.js";
export declare class DomainRepository implements IDomainRepository {
    findAll(): Promise<DomainEntity[]>;
    findByUrl(url: string): Promise<DomainEntity | null>;
    findActive(): Promise<DomainEntity[]>;
    findById(id: number): Promise<DomainEntity | null>;
    create(domain: Omit<DomainEntity, "id">): Promise<DomainEntity>;
    update(id: number, domain: Partial<DomainEntity>): Promise<DomainEntity>;
    delete(id: number): Promise<void>;
    getUserDomainsSummary(): Promise<any[]>;
    /**
     * Map database model to domain entity
     */
    private mapToDomain;
}
//# sourceMappingURL=DomainRepository.d.ts.map