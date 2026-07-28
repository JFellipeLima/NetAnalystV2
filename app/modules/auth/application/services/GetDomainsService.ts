/**
 * GetDomainsService - Use case for retrieving user-domain summary
 */

import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js"
import type { GetDomainsResponseDTO } from "../dtos/AuthDTOs.js"

export class GetDomainsService {
  constructor(private domainRepository: IDomainRepository) {}

  async execute(): Promise<GetDomainsResponseDTO[]> {
    const result = await this.domainRepository.getUserDomainsSummary();
    return result;
  }
}
