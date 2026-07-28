/**
 * AlertCheckerService - Periodic checks for latency, regional degradation and bot health
 */

import type { SendAlertService } from "./SendAlertService.js"
import type { IDomainRepository } from "../../../auth/domain/interfaces/IDomainRepository.js"
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js"
import type { IBotRepository } from "../../../bots/domain/interfaces/IBotRepository.js"
import type { ILogRepository } from "../../../logs/domain/interfaces/ILogRepository.js"
import type { AnalyticsService } from "../../../analytics/application/services/AnalyticsService.js"
import { Bot } from "../../../bots/domain/entities/Bot.js"

const LATENCY_BASELINE_HOURS = 24 * 7 // 7 days
const LATENCY_MIN_SAMPLES = 20
const REGIONAL_HOURS = 24

export class AlertCheckerService {
  private inactiveBotAlertsSent = new Set<number>()

  constructor(
    private sendAlertService: SendAlertService,
    private domainRepository: IDomainRepository,
    private userRepository: IUserRepository,
    private botRepository: IBotRepository,
    private logRepository: ILogRepository,
    private analyticsService: AnalyticsService
  ) {}

  async runAllChecks(): Promise<void> {
    try {
      await this.checkLatencyAlerts()
    } catch (error) {
      console.error("Latency alert check failed:", error)
    }

    try {
      await this.checkRegionalDegradation()
    } catch (error) {
      console.error("Regional degradation check failed:", error)
    }

    try {
      await this.checkBotHealth()
    } catch (error) {
      console.error("Bot health check failed:", error)
    }
  }

  private async checkLatencyAlerts(): Promise<void> {
    const domains = await this.domainRepository.findAll()

    for (const domain of domains) {
      try {
        await this.checkLatencyForDomain(domain.id, domain.url)
      } catch (error) {
        console.error(`Latency check failed for domain ${domain.id}:`, error)
      }
    }
  }

  private async checkLatencyForDomain(domainId: number, domainUrl: string): Promise<void> {
    const latestLogs = await this.logRepository.findByDomainPaginated(domainId, 1, 1)
    if (!latestLogs.length) {
      return
    }

    const latestLog = latestLogs[0]!
    if (latestLog.statusCode === 0 || latestLog.statusCode >= 400) {
      return
    }

    const endDate = new Date()
    const startDate = new Date(endDate.getTime() - LATENCY_BASELINE_HOURS * 60 * 60 * 1000)
    const baselineLogs = await this.logRepository.findByDomainAndDateRange(domainId, startDate, endDate)

    const nonErrorLogs = baselineLogs.filter((log) => log.statusCode !== 0 && log.statusCode < 400)
    if (nonErrorLogs.length < LATENCY_MIN_SAMPLES) {
      return
    }

    const latencies = nonErrorLogs.map((log) => log.latencyMs)
    const avg = this.average(latencies)
    const stddev = this.standardDeviation(latencies, avg)
    const threshold = avg + 2 * stddev

    if (latestLog.latencyMs > threshold) {
      const owners = await this.userRepository.findOwnersByDomain(domainId)
      const message = `Latency anomaly detected for ${domainUrl}: current ${latestLog.latencyMs.toFixed(2)}ms is above baseline ${avg.toFixed(2)}ms + 2σ (${threshold.toFixed(2)}ms)`

      for (const owner of owners) {
        await this.sendAlertService.execute({
          userId: owner.id,
          domainId,
          domainUrl,
          statusCode: latestLog.statusCode,
          type: "latency",
          message,
        })
      }
    }
  }

  private async checkRegionalDegradation(): Promise<void> {
    const domains = await this.domainRepository.findAll()

    for (const domain of domains) {
      try {
        await this.checkRegionalDegradationForDomain(domain.id, domain.url)
      } catch (error) {
        console.error(`Regional degradation check failed for domain ${domain.id}:`, error)
      }
    }
  }

  private async checkRegionalDegradationForDomain(domainId: number, domainUrl: string): Promise<void> {
    const byRegion = await this.analyticsService.getDomainByRegion(domainId, REGIONAL_HOURS)

    if (byRegion.length < 2) {
      return
    }

    for (const regionStat of byRegion) {
      const otherRegions = byRegion.filter((r) => r.region !== regionStat.region)
      const othersAvgUptime = this.average(otherRegions.map((r) => r.uptimePercent))
      const othersAvgLatency = this.average(otherRegions.map((r) => r.avgLatencyMs))

      const uptimeDegraded = regionStat.uptimePercent < 90 && othersAvgUptime > 99
      const latencyDegraded = othersAvgLatency > 0 && regionStat.avgLatencyMs > 2 * othersAvgLatency

      if (uptimeDegraded || latencyDegraded) {
        const owners = await this.userRepository.findOwnersByDomain(domainId)
        const reasons: string[] = []
        if (uptimeDegraded) {
          reasons.push(`uptime ${regionStat.uptimePercent.toFixed(2)}% (others ${othersAvgUptime.toFixed(2)}%)`)
        }
        if (latencyDegraded) {
          reasons.push(`avg latency ${regionStat.avgLatencyMs.toFixed(2)}ms (others ${othersAvgLatency.toFixed(2)}ms)`)
        }

        const message = `Regional degradation detected for ${domainUrl} in region ${regionStat.region}: ${reasons.join(", ")}`

        for (const owner of owners) {
          await this.sendAlertService.execute({
            userId: owner.id,
            domainId,
            domainUrl,
            statusCode: 503,
            type: "regional_degradation",
            message,
          })
        }
      }
    }
  }

  private async checkBotHealth(): Promise<void> {
    const bots = await this.botRepository.findAll()

    for (const botData of bots) {
      const bot = new Bot(botData)
      const isActive = bot.isActive()

      if (isActive) {
        this.inactiveBotAlertsSent.delete(bot.id)
        continue
      }

      if (this.inactiveBotAlertsSent.has(bot.id)) {
        continue
      }

      this.inactiveBotAlertsSent.add(bot.id)

      const users = await this.userRepository.findAll()
      const message = `Bot ${bot.ip} (${bot.region}) is inactive: last seen ${bot.lastSeen?.toISOString() ?? "never"}`

      for (const user of users) {
        if (!user.active) {
          continue
        }

        await this.sendAlertService.execute({
          userId: user.id,
          domainUrl: "bot-health",
          statusCode: 503,
          type: "bot_health",
          message,
        })
      }
    }
  }

  private average(values: number[]): number {
    if (values.length === 0) {
      return 0
    }
    return values.reduce((sum, value) => sum + value, 0) / values.length
  }

  private standardDeviation(values: number[], mean: number): number {
    if (values.length < 2) {
      return 0
    }
    const variance = values.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / values.length
    return Math.sqrt(variance)
  }
}
