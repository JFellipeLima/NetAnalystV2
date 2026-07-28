/**
 * AnalyticsController - HTTP adapter for domain analytics
 */
import { ok } from "../../../../shared/utils/httpHelpers.js";
import { Errors } from "../../../../shared/errors/AppError.js";
export class AnalyticsController {
    analyticsService;
    userRepository;
    constructor(analyticsService, userRepository) {
        this.analyticsService = analyticsService;
        this.userRepository = userRepository;
    }
    async summary(req, res) {
        const { id } = res.locals.params;
        const { hours } = res.locals.query;
        await this.ensureDomainOwnership(req, id);
        const result = await this.analyticsService.getDomainSummary(id, hours);
        ok(res, result);
    }
    async composition(req, res) {
        const { id } = res.locals.params;
        const { hours } = res.locals.query;
        await this.ensureDomainOwnership(req, id);
        const result = await this.analyticsService.getDomainComposition(id, hours);
        ok(res, result);
    }
    async byRegion(req, res) {
        const { id } = res.locals.params;
        const { hours } = res.locals.query;
        await this.ensureDomainOwnership(req, id);
        const result = await this.analyticsService.getDomainByRegion(id, hours);
        ok(res, result);
    }
    async infra(req, res) {
        const { id } = res.locals.params;
        const { hours } = res.locals.query;
        await this.ensureDomainOwnership(req, id);
        const result = await this.analyticsService.getDomainInfra(id, hours);
        ok(res, result);
    }
    async ensureDomainOwnership(req, domainId) {
        const userId = req.user?.userId;
        if (!userId) {
            throw Errors.unauthorized();
        }
        const domains = await this.userRepository.findUserDomains(userId);
        const ownsDomain = domains.some((domain) => domain.id === domainId);
        if (!ownsDomain) {
            throw Errors.forbidden("You do not have access to this domain");
        }
    }
}
//# sourceMappingURL=AnalyticsController.js.map