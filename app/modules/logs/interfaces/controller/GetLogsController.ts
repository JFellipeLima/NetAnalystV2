/**
 * GetLogsController - HTTP adapter for getting logs
 */

import type { Request, Response } from "express"
import type { GetLogsService } from "../../application/services/GetLogsService.js"
import { ok } from "../../../../shared/utils/httpHelpers.js"

export class GetLogsController {
  constructor(private getLogsService: GetLogsService) {}

  async handle(_req: Request, res: Response): Promise<void> {
    const { domain_id } = res.locals.body
    const logs = await this.getLogsService.execute({ domainId: domain_id })
    ok(res, logs)
  }
}
