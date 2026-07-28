/**
 * GetUserService - Use case for retrieving user by email
 */

import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import type { UserResponseDTO } from "../dtos/AuthDTOs.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class GetUserService {
  constructor(private userRepository: IUserRepository) {}

  async execute(email: string): Promise<UserResponseDTO> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw Errors.notFound("User not found");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      active: user.active,
      createdAt: user.createdAt,
    };
  }
}
