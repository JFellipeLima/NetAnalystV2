/**
 * GetBotHealthService - Use case for bot health overview
 */
import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js";
export interface BotHealthItem {
    id: number;
    ip: string;
    region: string;
    operatorName?: string;
    isResidential: boolean;
    status: "active" | "inactive";
    lastSeen?: Date;
    checksLast24h: number;
}
export interface BotHealthSummary {
    totalBots: number;
    active: number;
    inactive: number;
}
export interface BotHealthResult {
    bots: BotHealthItem[];
    summary: BotHealthSummary;
}
export declare class GetBotHealthService {
    private botRepository;
    constructor(botRepository: IBotRepository);
    execute(): Promise<BotHealthResult>;
}
//# sourceMappingURL=GetBotHealthService.d.ts.map