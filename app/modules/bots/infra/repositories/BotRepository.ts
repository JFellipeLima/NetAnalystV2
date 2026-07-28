/**
 * BotRepository - Adapter for Bot persistence using Prisma
 */

import prisma from "../../../../lib/prisma.js"
import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js"
import type { BotEntity } from "../../domain/entities/Bot.js"

export class BotRepository implements IBotRepository {
  async findAll(): Promise<BotEntity[]> {
    const bots = await prisma.bot.findMany({
      orderBy: { createdAt: "desc" },
    })

    return bots.map(this.mapToDomain)
  }

  async findByIp(ip: string): Promise<BotEntity | null> {
    const bot = await prisma.bot.findUnique({
      where: { ip },
    })

    return bot ? this.mapToDomain(bot) : null
  }

  async create(bot: Omit<BotEntity, "id" | "lastSeen" | "createdAt">): Promise<BotEntity> {
    const created = await prisma.bot.create({
      data: {
        ip: bot.ip,
        region: bot.region,
        operatorName: bot.operatorName,
        isResidential: bot.isResidential,
        osInfo: bot.osInfo,
        version: bot.version,
      },
    })

    return this.mapToDomain(created)
  }

  async touchLastSeen(ip: string): Promise<void> {
    await prisma.bot.update({
      where: { ip },
      data: { lastSeen: new Date() },
    })
  }

  async countChecksInLastHours(ip: string, hours: number): Promise<number> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000)
    const result = await prisma.logs.count({
      where: {
        bot_ip: ip,
        date: { gte: since },
      },
    })

    return result
  }

  /**
   * Map database model to domain entity
   */
  private mapToDomain(bot: any): BotEntity {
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
    }
  }
}
