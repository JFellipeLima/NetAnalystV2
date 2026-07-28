/**
 * AlertRepository - Adapter for Alert persistence using Prisma
 */
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js";
import type { AlertEntity, AlertType } from "../../domain/entities/Alert.js";
export declare class AlertRepository implements IAlertRepository {
    findByUser(userId: number): Promise<AlertEntity[]>;
    findPendingByUser(userId: number): Promise<AlertEntity[]>;
    findByDomain(domainId: number): Promise<AlertEntity[]>;
    findAll(): Promise<AlertEntity[]>;
    findRecentByType(type: AlertType, since: Date): Promise<AlertEntity[]>;
    create(alert: Omit<AlertEntity, "id" | "readAt">): Promise<AlertEntity>;
    updateStatus(id: number, status: "pending" | "sent" | "read"): Promise<AlertEntity>;
    delete(id: number): Promise<void>;
    /**
     * Map database model to domain entity
     */
    private mapToDomain;
}
//# sourceMappingURL=AlertRepository.d.ts.map