/**
 * ILogRepository - Port for Log persistence
 */
import type { LogEntity } from "../entities/Log.js";
export interface ILogRepository {
    /**
     * Get all logs or logs for a specific domain
     */
    findByDomain(domainId: number): Promise<LogEntity[]>;
    /**
     * Get all logs in the system
     */
    findAll(): Promise<LogEntity[]>;
    /**
     * Get logs with pagination
     */
    findByDomainPaginated(domainId: number, page: number, limit: number): Promise<LogEntity[]>;
    /**
     * Save a new log entry
     */
    create(log: Omit<LogEntity, "id">): Promise<LogEntity>;
    /**
     * Get logs by domain with date range
     */
    findByDomainAndDateRange(domainId: number, startDate: Date, endDate: Date): Promise<LogEntity[]>;
}
//# sourceMappingURL=ILogRepository.d.ts.map