/**
 * AnalyticsController - HTTP adapter for domain analytics
 */
import type { Request, Response } from "express";
import type { AnalyticsService } from "../../application/services/AnalyticsService.js";
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js";
export declare class AnalyticsController {
    private analyticsService;
    private userRepository;
    constructor(analyticsService: AnalyticsService, userRepository: IUserRepository);
    summary(req: Request, res: Response): Promise<void>;
    composition(req: Request, res: Response): Promise<void>;
    byRegion(req: Request, res: Response): Promise<void>;
    infra(req: Request, res: Response): Promise<void>;
    private ensureDomainOwnership;
}
//# sourceMappingURL=AnalyticsController.d.ts.map