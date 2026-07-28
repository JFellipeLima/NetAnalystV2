/**
 * DeleteUserService - Use case for deleting a user
 */

import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class DeleteUserService {
  constructor(private userRepository: IUserRepository) {}

  async execute(email: string): Promise<void> {
    // Get user first
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw Errors.notFound("User not found");
    }

    // Delete user
    await this.userRepository.delete(user.id);
  }
}
