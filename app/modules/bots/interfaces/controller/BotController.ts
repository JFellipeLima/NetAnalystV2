/**
 * BotController - HTTP adapter for bot management
 */

import type { Request, Response } from "express"
import type { CreateBotService } from "../../application/services/CreateBotService.js"
import type { GetBotsService } from "../../application/services/GetBotsService.js"
import type { GetBotHealthService } from "../../application/services/GetBotHealthService.js"
import { created, ok } from "../../../../shared/utils/httpHelpers.js"

export class BotController {
  constructor(
    private createBotService: CreateBotService,
    private getBotsService: GetBotsService,
    private getBotHealthService: GetBotHealthService
  ) {}

  async create(_req: Request, res: Response): Promise<void> {
    const { ip, region, operatorName, isResidential, osInfo, version } = res.locals.body

    const bot = await this.createBotService.execute({
      ip,
      region,
      operatorName,
      isResidential,
      osInfo,
      version,
    })

    created(res, bot)
  }

  async list(_req: Request, res: Response): Promise<void> {
    const bots = await this.getBotsService.execute()
    ok(res, bots)
  }

  async health(_req: Request, res: Response): Promise<void> {
    const result = await this.getBotHealthService.execute()
    ok(res, result)
  }
}
