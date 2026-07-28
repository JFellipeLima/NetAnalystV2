/**
 * BotRepository - Adapter for Bot persistence using Prisma
 */
import prisma from "../../../../lib/prisma.js";
export class BotRepository {
    async findAll() {
        const bots = await prisma.bot.findMany({
            orderBy: { createdAt: "desc" },
        });
        return bots.map(this.mapToDomain);
    }
    async findByIp(ip) {
        const bot = await prisma.bot.findUnique({
            where: { ip },
        });
        return bot ? this.mapToDomain(bot) : null;
    }
    async create(bot) {
        const created = await prisma.bot.create({
            data: {
                ip: bot.ip,
                region: bot.region,
                operatorName: bot.operatorName,
                isResidential: bot.isResidential,
                osInfo: bot.osInfo,
                version: bot.version,
            },
        });
        return this.mapToDomain(created);
    }
    async touchLastSeen(ip) {
        await prisma.bot.update({
            where: { ip },
            data: { lastSeen: new Date() },
        });
    }
    async countChecksInLastHours(ip, hours) {
        const since = new Date(Date.now() - hours * 60 * 60 * 1000);
        const result = await prisma.logs.count({
            where: {
                bot_ip: ip,
                date: { gte: since },
            },
        });
        return result;
    }
    /**
     * Map database model to domain entity
     */
    mapToDomain(bot) {
        return {
            id: bot.id,
            ip: bot.ip,
            region: bot.region,
            operatorName: bot.operatorName ?? undefined,
            isResidential: bot.isResidential,
            osInfo: bot.osInfo ?? undefined,
            version: bot.version ?? undefined,
            lastSeen: bot.lastSeen ?? undefined,
            createdAt: bot.createdAt,
        };
    }
}
//# sourceMappingURL=BotRepository.js.map