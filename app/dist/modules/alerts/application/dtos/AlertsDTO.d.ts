/**
 * Data Transfer Objects for Alerts
 */
import type { AlertType } from "../../domain/entities/Alert.js";
export interface CreateAlertDTO {
    domainId?: number;
    userId: number;
    type: AlertType;
    message: string;
}
export interface AlertResponseDTO {
    id: number;
    domainId?: number;
    userId: number;
    type: AlertType;
    message: string;
    status: "pending" | "sent" | "read";
    createdAt: Date;
    readAt?: Date;
    isPending: boolean;
}
export interface GetUserAlertsDTO {
    userId: number;
    includePending?: boolean;
}
//# sourceMappingURL=AlertsDTO.d.ts.map