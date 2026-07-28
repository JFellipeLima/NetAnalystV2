/**
 * DomainController - HTTP adapter for Domain operations
 */
import { ok, created } from "../../../../shared/utils/httpHelpers.js";
import { Errors } from "../../../../shared/errors/AppError.js";
export class DomainController {
    getDomainsService;
    getUserDomainsService;
    addDomainService;
    getActiveDomainsService;
    constructor(getDomainsService, getUserDomainsService, addDomainService, getActiveDomainsService) {
        this.getDomainsService = getDomainsService;
        this.getUserDomainsService = getUserDomainsService;
        this.addDomainService = addDomainService;
        this.getActiveDomainsService = getActiveDomainsService;
    }
    async getDomains(_req, res) {
        const domains = await this.getDomainsService.execute();
        ok(res, domains);
    }
    async getUserDomains(req, res) {
        const domains = await this.getUserDomainsService.execute(req.user.userId);
        ok(res, domains);
    }
    async getActiveDomains(_req, res) {
        const domains = await this.getActiveDomainsService.execute();
        ok(res, domains);
    }
    async addDomain(req, res) {
        const { email, domain } = res.locals.body;
        if (req.user?.email !== email) {
            throw Errors.forbidden("You can only manage your own domains");
        }
        await this.addDomainService.execute({ email, url: domain.url });
        created(res, { message: "Created" });
    }
}
//# sourceMappingURL=DomainController.js.map