/**
 * AnalyticsService - Use case for domain analytics
 */
import type { IAnalyticsRepository } from "../../domain/interfaces/IAnalyticsRepository.js";
import type { DomainSummaryResult, CompositionResult, ByRegionResult, InfraResult } from "../dtos/AnalyticsDTOs.js";
export declare class AnalyticsService {
    private analyticsRepository;
    constructor(analyticsRepository: IAnalyticsRepository);
    getDomainSummary(domainId: number, hours: number): Promise<DomainSummaryResult | null>;
    getDomainComposition(domainId: number, hours: number): Promise<CompositionResult[]>;
    getDomainByRegion(domainId: number, hours: number): Promise<ByRegionResult[]>;
    getDomainInfra(domainId: number, hours: number): Promise<InfraResult | null>;
}
//# sourceMappingURL=AnalyticsService.d.ts.map