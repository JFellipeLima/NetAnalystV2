/**
 * CreateLogController - HTTP adapter for creating logs (Bot endpoint)
 */
import type { Request, Response } from "express";
import type { CreateLogService } from "../../application/services/CreateLogService.js";
export declare class CreateLogController {
    private createLogService;
    constructor(createLogService: CreateLogService);
    handle(_req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=CreateLogController.d.ts.map