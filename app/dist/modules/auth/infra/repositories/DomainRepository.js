/**
 * DomainRepository - Adapter for Domain persistence using Prisma
 */
import prisma from "../../../../lib/prisma.js";
export class DomainRepository {
    async findAll() {
        const domains = await prisma.domains.findMany();
        return domains.map(this.mapToDomain);
    }
    async findByUrl(url) {
        const domain = await prisma.domains.findUnique({
            where: { url },
        });
        return domain ? this.mapToDomain(domain) : null;
    }
    async findActive() {
        const domains = await prisma.domains.findMany({
            where: { active: true },
        });
        return domains.map(this.mapToDomain);
    }
    async findById(id) {
        const domain = await prisma.domains.findUnique({
            where: { id },
        });
        return domain ? this.mapToDomain(domain) : null;
    }
    async create(domain) {
        const created = await prisma.domains.create({
            data: {
                url: domain.url,
                active: domain.active,
                last_check: domain.lastCheck,
            },
        });
        return this.mapToDomain(created);
    }
    async update(id, domain) {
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
    async delete(id) {
        await prisma.domains.delete({
            where: { id },
        });
    }
    async getUserDomainsSummary() {
        const result = await prisma.$queryRaw `
      SELECT u.name,
             STRING_AGG(d.url, ', ') AS domains
      FROM users u
      LEFT JOIN guys g ON g.user_id = u.id
      LEFT JOIN domains d ON g.domain_id = d.id
      GROUP BY u.name;
    `;
        return result;
    }
    /**
     * Map database model to domain entity
     */
    mapToDomain(domain) {
        return {
            id: domain.id,
            url: domain.url,
            active: domain.active,
            lastCheck: domain.last_check,
        };
    }
}
//# sourceMappingURL=DomainRepository.js.map