/**
 * Bot Entity - Core domain entity for registered monitoring bots
 */
export class Bot {
    id;
    ip;
    region;
    operatorName;
    isResidential;
    osInfo;
    version;
    lastSeen;
    createdAt;
    constructor(bot) {
        this.id = bot.id;
        this.ip = bot.ip;
        this.region = bot.region;
        this.operatorName = bot.operatorName;
        this.isResidential = bot.isResidential;
        this.osInfo = bot.osInfo;
        this.version = bot.version;
        this.lastSeen = bot.lastSeen;
        this.createdAt = bot.createdAt;
    }
    /**
     * Check if bot is active (reported within last 2 minutes)
     */
    isActive() {
        if (!this.lastSeen) {
            return false;
        }
        const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
        return this.lastSeen > twoMinutesAgo;
    }
}
//# sourceMappingURL=Bot.js.map