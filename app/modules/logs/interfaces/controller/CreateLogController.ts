/**
 * CreateLogController - HTTP adapter for creating logs (Bot endpoint)
 */

import type { Request, Response } from "express"
import type { CreateLogService } from "../../application/services/CreateLogService.js"
import { created } from "../../../../shared/utils/httpHelpers.js"

export class CreateLogController {
  constructor(private createLogService: CreateLogService) {}

  async handle(_req: Request, res: Response): Promise<void> {
    const {
      domainId,
      statusCode,
      latencyMs,
      method,
      timings,
      tls,
      serverHeader,
      cdnHeader,
      ageHeader,
      botIP,
      redirectChain,
      redirectFinalURL,
      ipFamilyUsed,
      dnsTimeout,
    } = res.locals.body

    await this.createLogService.execute({
      domainId,
      statusCode,
      latencyMs,
      method,
      timings,
      tls,
      serverHeader,
      cdnHeader,
      ageHeader,
      botIP,
      redirectChain,
      redirectFinalURL,
      ipFamilyUsed,
      dnsTimeout,
    })

    created(res, { message: "Log created successfully" })
  }
}
