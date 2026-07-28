/**
 * CreateLogService - Use case for creating log entries
 *
 * When a log represents an error (status 0 = unreachable, or >= 400),
 * the service fans out alerts to the domain owners without blocking
 * the bot's response.
 */

import type { ILogRepository } from "../../domain/interfaces/ILogRepository.js"
import type { IDomainRepository } from "../../../auth/domain/interfaces/IDomainRepository.js"
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js"
import type { IBotRepository } from "../../../bots/domain/interfaces/IBotRepository.js"
import type { SendAlertService } from "../../../alerts/application/services/SendAlertService.js"
import { Log } from "../../domain/entities/Log.js"
import { Errors } from "../../../../shared/errors/AppError.js"

interface CreateLogRequestDTO {
  domainId: number
  statusCode: number
  latencyMs: number
  method?: string
  timings?: {
    dnsMs?: number
    connectMs?: number
    tlsMs?: number
    ttfbMs?: number
  }
  tls?: {
    version?: string
    issuer?: string
  }
  serverHeader?: string
  cdnHeader?: string
  ageHeader?: string
  botIP?: string
  redirectChain?: number[]
  redirectFinalURL?: string
  ipFamilyUsed?: string
  dnsTimeout?: boolean
}

export class CreateLogService {
  constructor(
    private logRepository: ILogRepository,
    private domainRepository: IDomainRepository,
    private userRepository: IUserRepository,
    private botRepository: IBotRepository,
    private sendAlertService: SendAlertService
  ) {}

  async execute(request: CreateLogRequestDTO): Promise<void> {
    if (!request.domainId || request.statusCode === undefined || request.latencyMs === undefined) {
      throw Errors.badRequest("Invalid log data")
    }

    const log = await this.logRepository.create({
      domainId: request.domainId,
      statusCode: request.statusCode,
      latencyMs: request.latencyMs,
      method: request.method || "HEAD",
      date: new Date(),
      dnsMs: request.timings?.dnsMs,
      connectMs: request.timings?.connectMs,
      tlsMs: request.timings?.tlsMs,
      ttfbMs: request.timings?.ttfbMs,
      tlsVersion: request.tls?.version,
      tlsIssuer: request.tls?.issuer,
      serverHeader: request.serverHeader,
      cdnHeader: request.cdnHeader,
      ageHeader: request.ageHeader,
      botIP: request.botIP,
      redirectChain: request.redirectChain,
      redirectFinalURL: request.redirectFinalURL,
      ipFamilyUsed: request.ipFamilyUsed,
      dnsTimeout: request.dnsTimeout,
    })

    // Update bot lastSeen if IP is registered; ignore unknown bots
    if (request.botIP) {
      this.touchBotLastSeen(request.botIP).catch((error) =>
        console.error("Failed to update bot lastSeen:", error)
      )
    }

    const entity = new Log(log)
    if (entity.isError()) {
      // Fire-and-forget: alerting must not block the bot's response
      this.alertOwners(log.domainId, log.statusCode).catch((error) =>
        console.error("Failed to dispatch alerts:", error)
      )
    }
  }

  private async touchBotLastSeen(ip: string): Promise<void> {
    const bot = await this.botRepository.findByIp(ip)
    if (bot) {
      await this.botRepository.touchLastSeen(ip)
    }
  }

  private async alertOwners(domainId: number, statusCode: number): Promise<void> {
    const [domain, owners] = await Promise.all([
      this.domainRepository.findById(domainId),
      this.userRepository.findOwnersByDomain(domainId),
    ])

    if (!domain || owners.length === 0) {
      return
    }

    const message =
      statusCode === 0
        ? `${domain.url} is unreachable (network error)`
        : `${domain.url} returned status ${statusCode}`

    for (const owner of owners) {
      await this.sendAlertService.execute({
        userId: owner.id,
        domainId,
        domainUrl: domain.url,
        statusCode,
        type: "error",
        message,
      })
    }
  }
}
