/**
 * SendAlertController - HTTP adapter for sending alerts
 */
import type { Request, Response } from "express";
import type { SendAlertService } from "../../application/services/SendAlertService.js";
export declare class SendAlertController {
    private sendAlertService;
    constructor(sendAlertService: SendAlertService);
    handle(_req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=SendAlertController.d.ts.map