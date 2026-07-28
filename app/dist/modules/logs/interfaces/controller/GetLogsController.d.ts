/**
 * GetLogsController - HTTP adapter for getting logs
 */
import type { Request, Response } from "express";
import type { GetLogsService } from "../../application/services/GetLogsService.js";
export declare class GetLogsController {
    private getLogsService;
    constructor(getLogsService: GetLogsService);
    handle(_req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=GetLogsController.d.ts.map