/**
 * GetUserDomainsService - Use case for retrieving the authenticated user's domains
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { DomainEntity } from "../../domain/entities/Domain.js";
export declare class GetUserDomainsService {
    private userRepository;
    constructor(userRepository: IUserRepository);
    execute(userId: number): Promise<DomainEntity[]>;
}
//# sourceMappingURL=GetUserDomainsService.d.ts.map