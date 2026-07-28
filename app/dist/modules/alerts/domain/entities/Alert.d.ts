/**
 * Alert Entity - Core domain entity for system alerts
 */
export type AlertType = "error" | "latency" | "regional_degradation" | "bot_health";
export interface AlertEntity {
    id: number;
    domainId?: number;
    userId: number;
    type: AlertType;
    message: string;
    status: "pending" | "sent" | "read";
    createdAt: Date;
    readAt?: Date;
}
export declare class Alert implements AlertEntity {
    id: number;
    domainId?: number;
    userId: number;
    type: AlertType;
    message: string;
    status: "pending" | "sent" | "read";
    createdAt: Date;
    readAt?: Date;
    constructor(alert: AlertEntity);
    /**
     * Check if alert is still pending
     */
    isPending(): boolean;
    /**
     * Mark alert as read
     */
    markAsRead(): void;
}
//# sourceMappingURL=Alert.d.ts.map