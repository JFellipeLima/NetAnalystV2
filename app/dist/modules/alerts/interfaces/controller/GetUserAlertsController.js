/**
 * GetUserAlertsController - HTTP adapter for getting user alerts
 */
import { ok } from "../../../../shared/utils/httpHelpers.js";
import { Errors } from "../../../../shared/errors/AppError.js";
export class GetUserAlertsController {
    getUserAlertsService;
    constructor(getUserAlertsService) {
        this.getUserAlertsService = getUserAlertsService;
    }
    async handle(req, res) {
        const { userId } = res.locals.params;
        if (req.user?.userId !== userId) {
            throw Errors.forbidden("You can only view your own alerts");
        }
        const includePending = req.query.pending === "true";
        const alerts = await this.getUserAlertsService.execute({
            userId,
            includePending,
        });
        ok(res, alerts);
    }
}
//# sourceMappingURL=GetUserAlertsController.js.map