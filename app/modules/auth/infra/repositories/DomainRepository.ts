/**
 * DomainRepository - Adapter for Domain persistence using Prisma
 */

import prisma from "../../../../lib/prisma.js"
import type { IDomainRepository } from "../../domain/interfaces/IDomainRepository.js"
import type { DomainEntity } from "../../domain/entities/Domain.js"

export class DomainRepository implements IDomainRepository {
  async findAll(): Promise<DomainEntity[]> {
    const domains = await prisma.domains.findMany();

    return domains.map(this.mapToDomain);
  }

  async findByUrl(url: string): Promise<DomainEntity | null> {
    const domain = await prisma.domains.findUnique({
      where: { url },
    });

    return domain ? this.mapToDomain(domain) : null;
  }

  async findActive(): Promise<DomainEntity[]> {
    const domains = await prisma.domains.findMany({
      where: { active: true },
    });

    return domains.map(this.mapToDomain);
  }

  async findById(id: number): Promise<DomainEntity | null> {
    const domain = await prisma.domains.findUnique({
      where: { id },
    });

    return domain ? this.mapToDomain(domain) : null;
  }

  async create(domain: Omit<DomainEntity, "id">): Promise<DomainEntity> {
    const created = await prisma.domains.create({
      data: {
        url: domain.url,
        active: domain.active,
        last_check: domain.lastCheck,
      },
    });

    return this.mapToDomain(created);
  }

  async update(id: number, domain: Partial<DomainEntity>): Promise<DomainEntity> {
    const updated = await prisma.domains.update({
      where: { id },
      data: {
        url: domain.url,
        active: domain.active,
        last_check: domain.lastCheck,
      },
    });

    return this.mapToDomain(updated);
  }

  async delete(id: number): Promise<void> {
    await prisma.domains.delete({
      where: { id },
    });
  }

  async getUserDomainsSummary(): Promise<any[]> {
    const result = await prisma.$queryRaw`
      SELECT u.name,
             STRING_AGG(d.url, ', ') AS domains
      FROM users u
      LEFT JOIN guys g ON g.user_id = u.id
      LEFT JOIN domains d ON g.domain_id = d.id
      GROUP BY u.name;
    `;

    return result as any[];
  }

  /**
   * Map database model to domain entity
   */
  private mapToDomain(domain: any): DomainEntity {
    return {
      id: domain.id,
      url: domain.url,
      active: domain.active,
      lastCheck: domain.last_check,
    };
  }
}
