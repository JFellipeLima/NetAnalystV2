/**
 * BotRepository - Adapter for Bot persistence using Prisma
 */
import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js";
import type { BotEntity } from "../../domain/entities/Bot.js";
export declare class BotRepository implements IBotRepository {
    findAll(): Promise<BotEntity[]>;
    findByIp(ip: string): Promise<BotEntity | null>;
    create(bot: Omit<BotEntity, "id" | "lastSeen" | "createdAt">): Promise<BotEntity>;
    touchLastSeen(ip: string): Promise<void>;
    countChecksInLastHours(ip: string, hours: number): Promise<number>;
    /**
     * Map database model to domain entity
     */
    private mapToDomain;
}
//# sourceMappingURL=BotRepository.d.ts.map