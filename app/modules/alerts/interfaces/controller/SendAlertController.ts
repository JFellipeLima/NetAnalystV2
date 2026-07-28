/**
 * SendAlertController - HTTP adapter for sending alerts
 */

import type { Request, Response } from "express"
import type { SendAlertService } from "../../application/services/SendAlertService.js"
import { ok } from "../../../../shared/utils/httpHelpers.js"

export class SendAlertController {
  constructor(private sendAlertService: SendAlertService) {}

  async handle(_req: Request, res: Response): Promise<void> {
    const { userId, domainId, type, domainUrl, statusCode, message } = res.locals.body

    const alert = await this.sendAlertService.execute({
      userId,
      domainId,
      type,
      domainUrl,
      statusCode,
      message,
    })

    ok(res, {
      message: alert.status === "sent"
        ? "Alert sent successfully"
        : "Alert stored, email delivery pending",
    })
  }
}
