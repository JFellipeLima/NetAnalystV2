/**
 * Alert Entity - Core domain entity for system alerts
 */
export class Alert {
    id;
    domainId;
    userId;
    type;
    message;
    status;
    createdAt;
    readAt;
    constructor(alert) {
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
    isPending() {
        return this.status === "pending";
    }
    /**
     * Mark alert as read
     */
    markAsRead() {
        this.status = "read";
        this.readAt = new Date();
    }
}
//# sourceMappingURL=Alert.js.map