/**
 * CreateBotService - Use case for manually registering a bot
 */

import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js"
import type { BotEntity } from "../../domain/entities/Bot.js"
import { Errors } from "../../../../shared/errors/AppError.js"

interface CreateBotRequestDTO {
  ip: string
  region: string
  operatorName?: string
  isResidential?: boolean
  osInfo?: string
  version?: string
}

export class CreateBotService {
  constructor(private botRepository: IBotRepository) {}

  async execute(request: CreateBotRequestDTO): Promise<BotEntity> {
    if (!request.ip || !request.region) {
      throw Errors.badRequest("IP and region are required")
    }

    const existing = await this.botRepository.findByIp(request.ip)
    if (existing) {
      throw Errors.conflict("Bot with this IP already exists")
    }

    return this.botRepository.create({
      ip: request.ip,
      region: request.region,
      operatorName: request.operatorName,
      isResidential: request.isResidential ?? true,
      osInfo: request.osInfo,
      version: request.version,
    })
  }
}
