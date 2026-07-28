/**
 * AnalyticsService - Use case for domain analytics
 */

import type { IAnalyticsRepository } from "../../domain/interfaces/IAnalyticsRepository.js"
import type {
  DomainSummaryResult,
  CompositionResult,
  ByRegionResult,
  InfraResult,
} from "../dtos/AnalyticsDTOs.js"

export class AnalyticsService {
  constructor(private analyticsRepository: IAnalyticsRepository) {}

  async getDomainSummary(domainId: number, hours: number): Promise<DomainSummaryResult | null> {
    return this.analyticsRepository.getDomainSummary(domainId, hours)
  }

  async getDomainComposition(domainId: number, hours: number): Promise<CompositionResult[]> {
    return this.analyticsRepository.getDomainComposition(domainId, hours)
  }

  async getDomainByRegion(domainId: number, hours: number): Promise<ByRegionResult[]> {
    return this.analyticsRepository.getDomainByRegion(domainId, hours)
  }

  async getDomainInfra(domainId: number, hours: number): Promise<InfraResult | null> {
    return this.analyticsRepository.getDomainInfra(domainId, hours)
  }
}
