/**
 * GetBotHealthService - Use case for bot health overview
 */
import { Bot } from "../../domain/entities/Bot.js";
export class GetBotHealthService {
    botRepository;
    constructor(botRepository) {
        this.botRepository = botRepository;
    }
    async execute() {
        const bots = await this.botRepository.findAll();
        const botHealthItems = await Promise.all(bots.map(async (bot) => {
            const botEntity = new Bot(bot);
            const checksLast24h = await this.botRepository.countChecksInLastHours(bot.ip, 24);
            return {
                id: bot.id,
                ip: bot.ip,
                region: bot.region,
                operatorName: bot.operatorName,
                isResidential: bot.isResidential,
                status: botEntity.isActive() ? "active" : "inactive",
                lastSeen: bot.lastSeen,
                checksLast24h,
            };
        }));
        const totalBots = botHealthItems.length;
        const active = botHealthItems.filter((b) => b.status === "active").length;
        const inactive = totalBots - active;
        return {
            bots: botHealthItems,
            summary: { totalBots, active, inactive },
        };
    }
}
//# sourceMappingURL=GetBotHealthService.js.map