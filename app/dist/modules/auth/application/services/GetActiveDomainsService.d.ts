/**
 * GetActiveDomainsService - Use case for listing domains the bot should probe
 */
import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js";
interface BotDomainDTO {
    id: number;
    url: string;
}
export declare class GetActiveDomainsService {
    private domainRepository;
    constructor(domainRepository: IDomainRepository);
    execute(): Promise<BotDomainDTO[]>;
}
export {};
//# sourceMappingURL=GetActiveDomainsService.d.ts.map