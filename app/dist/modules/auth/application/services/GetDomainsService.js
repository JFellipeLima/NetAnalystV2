/**
 * GetDomainsService - Use case for retrieving user-domain summary
 */
export class GetDomainsService {
    domainRepository;
    constructor(domainRepository) {
        this.domainRepository = domainRepository;
    }
    async execute() {
        const result = await this.domainRepository.getUserDomainsSummary();
        return result;
    }
}
//# sourceMappingURL=GetDomainsService.js.map