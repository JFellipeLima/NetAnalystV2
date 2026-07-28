/**
 * LogRepository - Adapter for Log persistence using Prisma
 */
import type { ILogRepository } from "../../domain/interfaces/ILogRepository.js";
import type { LogEntity } from "../../domain/entities/Log.js";
export declare class LogRepository implements ILogRepository {
    findByDomain(domainId: number): Promise<LogEntity[]>;
    findAll(): Promise<LogEntity[]>;
    findByDomainPaginated(domainId: number, page: number, limit: number): Promise<LogEntity[]>;
    create(log: Omit<LogEntity, "id">): Promise<LogEntity>;
    findByDomainAndDateRange(domainId: number, startDate: Date, endDate: Date): Promise<LogEntity[]>;
    /**
     * Map database model to domain entity
     */
    private mapToDomain;
}
//# sourceMappingURL=LogRepository.d.ts.map