/**
 * BotController - HTTP adapter for bot management
 */
import { created, ok } from "../../../../shared/utils/httpHelpers.js";
export class BotController {
    createBotService;
    getBotsService;
    getBotHealthService;
    constructor(createBotService, getBotsService, getBotHealthService) {
        this.createBotService = createBotService;
        this.getBotsService = getBotsService;
        this.getBotHealthService = getBotHealthService;
    }
    async create(_req, res) {
        const { ip, region, operatorName, isResidential, osInfo, version } = res.locals.body;
        const bot = await this.createBotService.execute({
            ip,
            region,
            operatorName,
            isResidential,
            osInfo,
            version,
        });
        created(res, bot);
    }
    async list(_req, res) {
        const bots = await this.getBotsService.execute();
        ok(res, bots);
    }
    async health(_req, res) {
        const result = await this.getBotHealthService.execute();
        ok(res, result);
    }
}
//# sourceMappingURL=BotController.js.map