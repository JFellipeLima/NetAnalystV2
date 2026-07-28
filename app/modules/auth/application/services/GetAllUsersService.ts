/**
 * GetAllUsersService - Use case for retrieving all users
 */

import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import type { UserResponseDTO } from "../dtos/AuthDTOs.js"

export class GetAllUsersService {
  constructor(private userRepository: IUserRepository) {}

  async execute(): Promise<UserResponseDTO[]> {
    const users = await this.userRepository.findAll();

    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      active: user.active,
      createdAt: user.createdAt,
    }));
  }
}
