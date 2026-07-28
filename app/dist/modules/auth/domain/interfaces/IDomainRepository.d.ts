/**
 * IDomainRepository - Port for Domain persistence
 */
import type { DomainEntity } from "../entities/Domain.js";
export interface IDomainRepository {
    /**
     * Get all domains
     */
    findAll(): Promise<DomainEntity[]>;
    /**
     * Get domain by URL
     */
    findByUrl(url: string): Promise<DomainEntity | null>;
    /**
     * Get domain by ID
     */
    findById(id: number): Promise<DomainEntity | null>;
    /**
     * Create a new domain
     */
    create(domain: Omit<DomainEntity, "id">): Promise<DomainEntity>;
    /**
     * Update domain
     */
    update(id: number, domain: Partial<DomainEntity>): Promise<DomainEntity>;
    /**
     * Delete domain
     */
    delete(id: number): Promise<void>;
    /**
     * Get all active domains
     */
    findActive(): Promise<DomainEntity[]>;
    /**
     * Get user domains summary (users and their domains)
     */
    getUserDomainsSummary(): Promise<any[]>;
}
//# sourceMappingURL=IDomainRepository.d.ts.map