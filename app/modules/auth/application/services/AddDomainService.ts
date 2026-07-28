/**
 * AddDomainService - Use case for adding a domain to a user
 */

import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js"
import type { AddDomainDTO } from "../dtos/AuthDTOs.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class AddDomainService {
  constructor(
    private userRepository: IUserRepository,
    private domainRepository: IDomainRepository
  ) {}

  async execute(request: AddDomainDTO): Promise<void> {
    // Get user
    const user = await this.userRepository.findByEmail(request.email);
    if (!user) {
      throw Errors.notFound("User not found");
    }

    // Check if domain already exists
    let domain = await this.domainRepository.findByUrl(request.url);

    if (!domain) {
      // Create new domain
      domain = await this.domainRepository.create({
        url: request.url,
        active: true,
        lastCheck: new Date(),
      });
    }

    // Add domain to user
    await this.userRepository.addDomainToUser(user.id, domain.id);
  }
}
