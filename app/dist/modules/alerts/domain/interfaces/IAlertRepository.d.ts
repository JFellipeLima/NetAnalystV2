/**
 * IAlertRepository - Port for Alert persistence
 */
import type { AlertEntity, AlertType } from "../entities/Alert.js";
export interface IAlertRepository {
    /**
     * Get all alerts for a user
     */
    findByUser(userId: number): Promise<AlertEntity[]>;
    /**
     * Get pending alerts for a user
     */
    findPendingByUser(userId: number): Promise<AlertEntity[]>;
    /**
     * Get all alerts for a domain
     */
    findByDomain(domainId: number): Promise<AlertEntity[]>;
    /**
     * Get all alerts
     */
    findAll(): Promise<AlertEntity[]>;
    /**
     * Find recent alerts by type and optional bot indicator in message
     */
    findRecentByType(type: AlertType, since: Date): Promise<AlertEntity[]>;
    /**
     * Create a new alert
     */
    create(alert: Omit<AlertEntity, "id" | "readAt">): Promise<AlertEntity>;
    /**
     * Update alert status
     */
    updateStatus(id: number, status: "pending" | "sent" | "read"): Promise<AlertEntity>;
    /**
     * Delete an alert
     */
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=IAlertRepository.d.ts.map