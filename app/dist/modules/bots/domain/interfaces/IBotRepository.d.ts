/**
 * IBotRepository - Port for Bot persistence
 */
import type { BotEntity } from "../entities/Bot.js";
export interface IBotRepository {
    /**
     * Find all registered bots
     */
    findAll(): Promise<BotEntity[]>;
    /**
     * Find a bot by its IP address
     */
    findByIp(ip: string): Promise<BotEntity | null>;
    /**
     * Create a new bot registration
     */
    create(bot: Omit<BotEntity, "id" | "lastSeen" | "createdAt">): Promise<BotEntity>;
    /**
     * Update lastSeen timestamp for a bot by IP
     */
    touchLastSeen(ip: string): Promise<void>;
    /**
     * Count logs produced by a bot IP in the last N hours
     */
    countChecksInLastHours(ip: string, hours: number): Promise<number>;
}
//# sourceMappingURL=IBotRepository.d.ts.map