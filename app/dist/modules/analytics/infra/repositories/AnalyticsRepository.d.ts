/**
 * AnalyticsRepository - Adapter for analytics raw SQL queries
 */
import type { IAnalyticsRepository } from "../../domain/interfaces/IAnalyticsRepository.js";
import type { DomainSummaryResult, CompositionResult, ByRegionResult, InfraResult } from "../../application/dtos/AnalyticsDTOs.js";
export declare class AnalyticsRepository implements IAnalyticsRepository {
    getDomainSummary(domainId: number, hours: number): Promise<DomainSummaryResult | null>;
    getDomainComposition(domainId: number, hours: number): Promise<CompositionResult[]>;
    getDomainByRegion(domainId: number, hours: number): Promise<ByRegionResult[]>;
    getDomainInfra(domainId: number, hours: number): Promise<InfraResult | null>;
    private extractCdnProvider;
}
//# sourceMappingURL=AnalyticsRepository.d.ts.map