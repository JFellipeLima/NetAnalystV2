/**
 * GetUserAlertsService - Use case for retrieving user alerts
 */
import { Alert } from "../../domain/entities/Alert.js";
export class GetUserAlertsService {
    alertRepository;
    constructor(alertRepository) {
        this.alertRepository = alertRepository;
    }
    async execute(request) {
        const alerts = request.includePending
            ? await this.alertRepository.findPendingByUser(request.userId)
            : await this.alertRepository.findByUser(request.userId);
        return alerts.map((alert) => {
            const alertEntity = new Alert(alert);
            return {
                id: alert.id,
                domainId: alert.domainId,
                userId: alert.userId,
                type: alert.type,
                message: alert.message,
                status: alert.status,
                createdAt: alert.createdAt,
                readAt: alert.readAt,
                isPending: alertEntity.isPending(),
            };
        });
    }
}
//# sourceMappingURL=GetUserAlertsService.js.map