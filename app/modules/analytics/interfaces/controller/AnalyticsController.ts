/**
 * AnalyticsController - HTTP adapter for domain analytics
 */

import type { Request, Response } from "express"
import type { AnalyticsService } from "../../application/services/AnalyticsService.js"
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js"
import { ok } from "../../../../shared/utils/httpHelpers.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class AnalyticsController {
  constructor(
    private analyticsService: AnalyticsService,
    private userRepository: IUserRepository
  ) {}

  async summary(req: Request, res: Response): Promise<void> {
    const { id } = res.locals.params
    const { hours } = res.locals.query

    await this.ensureDomainOwnership(req, id)

    const result = await this.analyticsService.getDomainSummary(id, hours)
    ok(res, result)
  }

  async composition(req: Request, res: Response): Promise<void> {
    const { id } = res.locals.params
    const { hours } = res.locals.query

    await this.ensureDomainOwnership(req, id)

    const result = await this.analyticsService.getDomainComposition(id, hours)
    ok(res, result)
  }

  async byRegion(req: Request, res: Response): Promise<void> {
    const { id } = res.locals.params
    const { hours } = res.locals.query

    await this.ensureDomainOwnership(req, id)

    const result = await this.analyticsService.getDomainByRegion(id, hours)
    ok(res, result)
  }

  async infra(req: Request, res: Response): Promise<void> {
    const { id } = res.locals.params
    const { hours } = res.locals.query

    await this.ensureDomainOwnership(req, id)

    const result = await this.analyticsService.getDomainInfra(id, hours)
    ok(res, result)
  }

  private async ensureDomainOwnership(req: Request, domainId: number): Promise<void> {
    const userId = req.user?.userId
    if (!userId) {
      throw Errors.unauthorized()
    }

    const domains = await this.userRepository.findUserDomains(userId)
    const ownsDomain = domains.some((domain: any) => domain.id === domainId)
    if (!ownsDomain) {
      throw Errors.forbidden("You do not have access to this domain")
    }
  }
}
