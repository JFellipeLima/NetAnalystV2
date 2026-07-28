/**
 * GetLogsController - HTTP adapter for getting logs
 */
import { ok } from "../../../../shared/utils/httpHelpers.js";
export class GetLogsController {
    getLogsService;
    constructor(getLogsService) {
        this.getLogsService = getLogsService;
    }
    async handle(_req, res) {
        const { domain_id } = res.locals.body;
        const logs = await this.getLogsService.execute({ domainId: domain_id });
        ok(res, logs);
    }
}
//# sourceMappingURL=GetLogsController.js.map