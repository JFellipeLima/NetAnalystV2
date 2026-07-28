/**
 * CreateLogController - HTTP adapter for creating logs (Bot endpoint)
 */
import { created } from "../../../../shared/utils/httpHelpers.js";
export class CreateLogController {
    createLogService;
    constructor(createLogService) {
        this.createLogService = createLogService;
    }
    async handle(_req, res) {
        const { domainId, statusCode, latencyMs, method, timings, tls, serverHeader, cdnHeader, ageHeader, botIP, redirectChain, redirectFinalURL, ipFamilyUsed, dnsTimeout, } = res.locals.body;
        await this.createLogService.execute({
            domainId,
            statusCode,
            latencyMs,
            method,
            timings,
            tls,
            serverHeader,
            cdnHeader,
            ageHeader,
            botIP,
            redirectChain,
            redirectFinalURL,
            ipFamilyUsed,
            dnsTimeout,
        });
        created(res, { message: "Log created successfully" });
    }
}
//# sourceMappingURL=CreateLogController.js.map