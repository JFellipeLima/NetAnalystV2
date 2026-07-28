/**
 * UserRepository - Adapter for User persistence using Prisma
 */

import prisma from "../../../../lib/prisma.js"
import type { IUserRepository } from "../../domain/interfaces/IUserRepository.js"
import type { UserEntity } from "../../domain/entities/User.js"
import type { DomainEntity } from "../../domain/entities/Domain.js"

export class UserRepository implements IUserRepository {
  async findAll(): Promise<UserEntity[]> {
    const users = await prisma.users.findMany();

    return users.map(this.mapToDomain);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await prisma.users.findUnique({
      where: { email },
    });

    return user ? this.mapToDomain(user) : null;
  }

  async findById(id: number): Promise<UserEntity | null> {
    const user = await prisma.users.findUnique({
      where: { id },
    });

    return user ? this.mapToDomain(user) : null;
  }

  async create(user: Omit<UserEntity, "id" | "createdAt">): Promise<UserEntity> {
    const created = await prisma.users.create({
      data: {
        name: user.name,
        email: user.email,
        passkey: user.passkey,
        active: user.active,
      },
    });

    return this.mapToDomain(created);
  }

  async update(id: number, user: Partial<UserEntity>): Promise<UserEntity> {
    const updated = await prisma.users.update({
      where: { id },
      data: user,
    });

    return this.mapToDomain(updated);
  }

  async delete(id: number): Promise<void> {
    await prisma.users.delete({
      where: { id },
    });
  }

  async findUserDomains(userId: number): Promise<any[]> {
    const domains = await prisma.guys.findMany({
      where: { user_id: userId },
      include: { domains: true },
    });

    return domains.map((g) => g.domains);
  }

  async findUserDomainEntities(userId: number): Promise<DomainEntity[]> {
    const rows = await prisma.guys.findMany({
      where: { user_id: userId },
      include: { domains: true },
    });

    return rows.map((g) => this.mapToDomainEntity(g.domains));
  }

  private mapToDomainEntity(domain: any): DomainEntity {
    return {
      id: domain.id,
      url: domain.url,
      active: domain.active,
      lastCheck: domain.last_check,
    };
  }

  async findOwnersByDomain(domainId: number): Promise<UserEntity[]> {
    const rows = await prisma.guys.findMany({
      where: { domain_id: domainId },
      include: { users: true },
    });

    return rows.map((g) => this.mapToDomain(g.users));
  }

  async addDomainToUser(userId: number, domainId: number): Promise<void> {
    // Check if already exists
    const exists = await prisma.guys.findUnique({
      where: {
        user_id_domain_id: {
          user_id: userId,
          domain_id: domainId,
        },
      },
    });

    if (!exists) {
      await prisma.guys.create({
        data: {
          user_id: userId,
          domain_id: domainId,
        },
      });
    }
  }

  async removeDomainFromUser(userId: number, domainId: number): Promise<void> {
    await prisma.guys.delete({
      where: {
        user_id_domain_id: {
          user_id: userId,
          domain_id: domainId,
        },
      },
    });
  }

  /**
   * Map database model to domain entity
   */
  private mapToDomain(user: any): UserEntity {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      passkey: user.passkey,
      active: user.active,
      createdAt: user.created_at,
    };
  }
}
