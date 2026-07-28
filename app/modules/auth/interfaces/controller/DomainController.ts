/**
 * DomainController - HTTP adapter for Domain operations
 */

import type { Request, Response } from "express"
import type { GetDomainsService } from "../../application/services/GetDomainsService.js"
import type { GetUserDomainsService } from "../../application/services/GetUserDomainsService.js"
import type { GetActiveDomainsService } from "../../application/services/GetActiveDomainsService.js"
import type { AddDomainService } from "../../application/services/AddDomainService.js"
import { ok, created } from "../../../../shared/utils/httpHelpers.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class DomainController {
  constructor(
    private getDomainsService: GetDomainsService,
    private getUserDomainsService: GetUserDomainsService,
    private addDomainService: AddDomainService,
    private getActiveDomainsService: GetActiveDomainsService
  ) {}

  async getDomains(_req: Request, res: Response): Promise<void> {
    const domains = await this.getDomainsService.execute()
    ok(res, domains)
  }

  async getUserDomains(req: Request, res: Response): Promise<void> {
    const domains = await this.getUserDomainsService.execute(req.user!.userId)
    ok(res, domains)
  }

  async getActiveDomains(_req: Request, res: Response): Promise<void> {
    const domains = await this.getActiveDomainsService.execute()
    ok(res, domains)
  }

  async addDomain(req: Request, res: Response): Promise<void> {
    const { email, domain } = res.locals.body

    if (req.user?.email !== email) {
      throw Errors.forbidden("You can only manage your own domains")
    }

    await this.addDomainService.execute({ email, url: domain.url })

    created(res, { message: "Created" })
  }
}
