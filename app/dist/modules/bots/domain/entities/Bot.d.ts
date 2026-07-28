/**
 * Bot Entity - Core domain entity for registered monitoring bots
 */
export interface BotEntity {
    id: number;
    ip: string;
    region: string;
    operatorName?: string;
    isResidential: boolean;
    osInfo?: string;
    version?: string;
    lastSeen?: Date;
    createdAt: Date;
}
export declare class Bot implements BotEntity {
    id: number;
    ip: string;
    region: string;
    operatorName?: string;
    isResidential: boolean;
    osInfo?: string;
    version?: string;
    lastSeen?: Date;
    createdAt: Date;
    constructor(bot: BotEntity);
    /**
     * Check if bot is active (reported within last 2 minutes)
     */
    isActive(): boolean;
}
//# sourceMappingURL=Bot.d.ts.map