/**
 * AnalyticsService - Use case for domain analytics
 */
export class AnalyticsService {
    analyticsRepository;
    constructor(analyticsRepository) {
        this.analyticsRepository = analyticsRepository;
    }
    async getDomainSummary(domainId, hours) {
        return this.analyticsRepository.getDomainSummary(domainId, hours);
    }
    async getDomainComposition(domainId, hours) {
        return this.analyticsRepository.getDomainComposition(domainId, hours);
    }
    async getDomainByRegion(domainId, hours) {
        return this.analyticsRepository.getDomainByRegion(domainId, hours);
    }
    async getDomainInfra(domainId, hours) {
        return this.analyticsRepository.getDomainInfra(domainId, hours);
    }
}
//# sourceMappingURL=AnalyticsService.js.map