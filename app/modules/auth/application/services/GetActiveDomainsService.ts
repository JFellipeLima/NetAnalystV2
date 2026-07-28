/**
 * GetActiveDomainsService - Use case for listing domains the bot should probe
 */

import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js"

interface BotDomainDTO {
  id: number
  url: string
}

export class GetActiveDomainsService {
  constructor(private domainRepository: IDomainRepository) {}

  async execute(): Promise<BotDomainDTO[]> {
    const domains = await this.domainRepository.findActive()

    return domains.map((domain) => ({
      id: domain.id,
      url: domain.url,
    }))
  }
}
