/**
 * GetDomainsService - Use case for retrieving user-domain summary
 */
import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js";
import type { GetDomainsResponseDTO } from "../dtos/AuthDTOs.js";
export declare class GetDomainsService {
    private domainRepository;
    constructor(domainRepository: IDomainRepository);
    execute(): Promise<GetDomainsResponseDTO[]>;
}
//# sourceMappingURL=GetDomainsService.d.ts.map