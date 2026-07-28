/**
 * GetUserAlertsController - HTTP adapter for getting user alerts
 */

import type { Request, Response } from "express"
import type { GetUserAlertsService } from "../../application/services/GetUserAlertsService.js"
import { ok } from "../../../../shared/utils/httpHelpers.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class GetUserAlertsController {
  constructor(private getUserAlertsService: GetUserAlertsService) {}

  async handle(req: Request, res: Response): Promise<void> {
    const { userId } = res.locals.params

    if (req.user?.userId !== userId) {
      throw Errors.forbidden("You can only view your own alerts")
    }

    const includePending = req.query.pending === "true"

    const alerts = await this.getUserAlertsService.execute({
      userId,
      includePending,
    })

    ok(res, alerts)
  }
}
