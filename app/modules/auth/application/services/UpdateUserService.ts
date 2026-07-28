/**
 * UpdateUserService - Use case for updating user data
 */

import bcrypt from "bcrypt"
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import type { UpdateUserDTO, UserResponseDTO } from "../dtos/AuthDTOs.js"
import { Errors } from "../../../../shared/errors/AppError.js"

const SALT_ROUNDS = 10

export class UpdateUserService {
  constructor(private userRepository: IUserRepository) {}

  async execute(email: string, data: UpdateUserDTO): Promise<UserResponseDTO> {
    // Get user first
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw Errors.notFound("User not found");
    }

    // Re-hash the password when it is being changed
    const passkey = data.passkey
      ? await bcrypt.hash(data.passkey, SALT_ROUNDS)
      : undefined;

    // Update user
    const updated = await this.userRepository.update(user.id, {
      name: data.name,
      email: data.email,
      passkey,
      active: data.active,
    });

    return {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      active: updated.active,
      createdAt: updated.createdAt,
    };
  }
}
