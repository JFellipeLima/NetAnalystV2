/**
 * GetUserDomainsService - Use case for retrieving the authenticated user's domains
 */

import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import type { DomainEntity } from "../../domain/entities/Domain.js"

export class GetUserDomainsService {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: number): Promise<DomainEntity[]> {
    return this.userRepository.findUserDomainEntities(userId)
  }
}
