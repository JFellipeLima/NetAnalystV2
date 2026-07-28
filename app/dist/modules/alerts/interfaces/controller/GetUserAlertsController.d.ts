/**
 * GetUserAlertsController - HTTP adapter for getting user alerts
 */
import type { Request, Response } from "express";
import type { GetUserAlertsService } from "../../application/services/GetUserAlertsService.js";
export declare class GetUserAlertsController {
    private getUserAlertsService;
    constructor(getUserAlertsService: GetUserAlertsService);
    handle(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=GetUserAlertsController.d.ts.map