/**
 * IAnalyticsRepository - Port for analytics raw SQL queries
 */
import type { DomainSummaryResult, CompositionResult, ByRegionResult, InfraResult } from "../../application/dtos/AnalyticsDTOs.js";
export interface IAnalyticsRepository {
    getDomainSummary(domainId: number, hours: number): Promise<DomainSummaryResult | null>;
    getDomainComposition(domainId: number, hours: number): Promise<CompositionResult[]>;
    getDomainByRegion(domainId: number, hours: number): Promise<ByRegionResult[]>;
    getDomainInfra(domainId: number, hours: number): Promise<InfraResult | null>;
}
//# sourceMappingURL=IAnalyticsRepository.d.ts.map