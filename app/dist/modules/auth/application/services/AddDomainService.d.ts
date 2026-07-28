/**
 * AddDomainService - Use case for adding a domain to a user
 */
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js";
import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js";
import type { AddDomainDTO } from "../dtos/AuthDTOs.js";
export declare class AddDomainService {
    private userRepository;
    private domainRepository;
    constructor(userRepository: IUserRepository, domainRepository: IDomainRepository);
    execute(request: AddDomainDTO): Promise<void>;
}
//# sourceMappingURL=AddDomainService.d.ts.map