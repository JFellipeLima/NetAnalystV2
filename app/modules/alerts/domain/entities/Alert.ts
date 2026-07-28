/**
 * Alert Entity - Core domain entity for system alerts
 */

export type AlertType = "error" | "latency" | "regional_degradation" | "bot_health"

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

export class Alert implements AlertEntity {
  id: number;
  domainId?: number;
  userId: number;
  type: AlertType;
  message: string;
  status: "pending" | "sent" | "read";
  createdAt: Date;
  readAt?: Date;

  constructor(alert: AlertEntity) {
    this.id = alert.id;
    this.domainId = alert.domainId;
    this.userId = alert.userId;
    this.type = alert.type;
    this.message = alert.message;
    this.status = alert.status;
    this.createdAt = alert.createdAt;
    this.readAt = alert.readAt;
  }

  /**
   * Check if alert is still pending
   */
  isPending(): boolean {
    return this.status === "pending";
  }

  /**
   * Mark alert as read
   */
  markAsRead(): void {
    this.status = "read";
    this.readAt = new Date();
  }
}
