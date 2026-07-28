/**
 * GetBotsService - Use case for listing registered bots
 */

import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js"
import type { BotEntity } from "../../domain/entities/Bot.js"

export class GetBotsService {
  constructor(private botRepository: IBotRepository) {}

  async execute(): Promise<BotEntity[]> {
    return this.botRepository.findAll()
  }
}
