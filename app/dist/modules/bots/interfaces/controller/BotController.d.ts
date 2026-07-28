/**
 * BotController - HTTP adapter for bot management
 */
import type { Request, Response } from "express";
import type { CreateBotService } from "../../application/services/CreateBotService.js";
import type { GetBotsService } from "../../application/services/GetBotsService.js";
import type { GetBotHealthService } from "../../application/services/GetBotHealthService.js";
export declare class BotController {
    private createBotService;
    private getBotsService;
    private getBotHealthService;
    constructor(createBotService: CreateBotService, getBotsService: GetBotsService, getBotHealthService: GetBotHealthService);
    create(_req: Request, res: Response): Promise<void>;
    list(_req: Request, res: Response): Promise<void>;
    health(_req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=BotController.d.ts.map