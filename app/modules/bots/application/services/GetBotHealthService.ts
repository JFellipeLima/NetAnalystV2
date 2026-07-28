/**
 * GetBotHealthService - Use case for bot health overview
 */

import { Bot } from "../../domain/entities/Bot.js"
import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js"

export interface BotHealthItem {
  id: number
  ip: string
  region: string
  operatorName?: string
  isResidential: boolean
  status: "active" | "inactive"
  lastSeen?: Date
  checksLast24h: number
}

export interface BotHealthSummary {
  totalBots: number
  active: number
  inactive: number
}

export interface BotHealthResult {
  bots: BotHealthItem[]
  summary: BotHealthSummary
}

export class GetBotHealthService {
  constructor(private botRepository: IBotRepository) {}

  async execute(): Promise<BotHealthResult> {
    const bots = await this.botRepository.findAll()

    const botHealthItems: BotHealthItem[] = await Promise.all(
      bots.map(async (bot) => {
        const botEntity = new Bot(bot)
        const checksLast24h = await this.botRepository.countChecksInLastHours(bot.ip, 24)

        return {
          id: bot.id,
          ip: bot.ip,
          region: bot.region,
          operatorName: bot.operatorName,
          isResidential: bot.isResidential,
          status: botEntity.isActive() ? "active" : "inactive",
          lastSeen: bot.lastSeen,
          checksLast24h,
        }
      })
    )

    const totalBots = botHealthItems.length
    const active = botHealthItems.filter((b) => b.status === "active").length
    const inactive = totalBots - active

    return {
      bots: botHealthItems,
      summary: { totalBots, active, inactive },
    }
  }
}
