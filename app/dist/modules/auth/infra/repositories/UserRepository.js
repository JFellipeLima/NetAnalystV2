/**
 * UserRepository - Adapter for User persistence using Prisma
 */
import prisma from "../../../../lib/prisma.js";
export class UserRepository {
    async findAll() {
        const users = await prisma.users.findMany();
        return users.map(this.mapToDomain);
    }
    async findByEmail(email) {
        const user = await prisma.users.findUnique({
            where: { email },
        });
        return user ? this.mapToDomain(user) : null;
    }
    async findById(id) {
        const user = await prisma.users.findUnique({
            where: { id },
        });
        return user ? this.mapToDomain(user) : null;
    }
    async create(user) {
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
    async update(id, user) {
        const updated = await prisma.users.update({
            where: { id },
            data: user,
        });
        return this.mapToDomain(updated);
    }
    async delete(id) {
        await prisma.users.delete({
            where: { id },
        });
    }
    async findUserDomains(userId) {
        const domains = await prisma.guys.findMany({
            where: { user_id: userId },
            include: { domains: true },
        });
        return domains.map((g) => g.domains);
    }
    async findUserDomainEntities(userId) {
        const rows = await prisma.guys.findMany({
            where: { user_id: userId },
            include: { domains: true },
        });
        return rows.map((g) => this.mapToDomainEntity(g.domains));
    }
    mapToDomainEntity(domain) {
        return {
            id: domain.id,
            url: domain.url,
            active: domain.active,
            lastCheck: domain.last_check,
        };
    }
    async findOwnersByDomain(domainId) {
        const rows = await prisma.guys.findMany({
            where: { domain_id: domainId },
            include: { users: true },
        });
        return rows.map((g) => this.mapToDomain(g.users));
    }
    async addDomainToUser(userId, domainId) {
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
    async removeDomainFromUser(userId, domainId) {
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
    mapToDomain(user) {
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
//# sourceMappingURL=UserRepository.js.map