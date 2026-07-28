/**
 * SendAlertController - HTTP adapter for sending alerts
 */
import { ok } from "../../../../shared/utils/httpHelpers.js";
export class SendAlertController {
    sendAlertService;
    constructor(sendAlertService) {
        this.sendAlertService = sendAlertService;
    }
    async handle(_req, res) {
        const { userId, domainId, type, domainUrl, statusCode, message } = res.locals.body;
        const alert = await this.sendAlertService.execute({
            userId,
            domainId,
            type,
            domainUrl,
            statusCode,
            message,
        });
        ok(res, {
            message: alert.status === "sent"
                ? "Alert sent successfully"
                : "Alert stored, email delivery pending",
        });
    }
}
//# sourceMappingURL=SendAlertController.js.map