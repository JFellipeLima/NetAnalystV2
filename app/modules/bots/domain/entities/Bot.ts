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

export class Bot implements BotEntity {
  id: number;
  ip: string;
  region: string;
  operatorName?: string;
  isResidential: boolean;
  osInfo?: string;
  version?: string;
  lastSeen?: Date;
  createdAt: Date;

  constructor(bot: BotEntity) {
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
  isActive(): boolean {
    if (!this.lastSeen) {
      return false;
    }
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    return this.lastSeen > twoMinutesAgo;
  }
}
