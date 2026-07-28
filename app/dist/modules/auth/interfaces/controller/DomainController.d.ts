/**
 * DomainController - HTTP adapter for Domain operations
 */
import type { Request, Response } from "express";
import type { GetDomainsService } from "../../application/services/GetDomainsService.js";
import type { GetUserDomainsService } from "../../application/services/GetUserDomainsService.js";
import type { GetActiveDomainsService } from "../../application/services/GetActiveDomainsService.js";
import type { AddDomainService } from "../../application/services/AddDomainService.js";
export declare class DomainController {
    private getDomainsService;
    private getUserDomainsService;
    private addDomainService;
    private getActiveDomainsService;
    constructor(getDomainsService: GetDomainsService, getUserDomainsService: GetUserDomainsService, addDomainService: AddDomainService, getActiveDomainsService: GetActiveDomainsService);
    getDomains(_req: Request, res: Response): Promise<void>;
    getUserDomains(req: Request, res: Response): Promise<void>;
    getActiveDomains(_req: Request, res: Response): Promise<void>;
    addDomain(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=DomainController.d.ts.map