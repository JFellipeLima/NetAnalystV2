/**
 * GetActiveDomainsService - Use case for listing domains the bot should probe
 */
export class GetActiveDomainsService {
    domainRepository;
    constructor(domainRepository) {
        this.domainRepository = domainRepository;
    }
    async execute() {
        const domains = await this.domainRepository.findActive();
        return domains.map((domain) => ({
            id: domain.id,
            url: domain.url,
        }));
    }
}
//# sourceMappingURL=GetActiveDomainsService.js.map