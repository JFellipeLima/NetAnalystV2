/**
 * AlertRepository - Adapter for Alert persistence using Prisma
 */
import prisma from "../../../../lib/prisma.js";
export class AlertRepository {
    async findByUser(userId) {
        const alerts = await prisma.alerts.findMany({
            where: { user_id: userId },
            orderBy: { created_at: "desc" },
        });
        return alerts.map(this.mapToDomain);
    }
    async findPendingByUser(userId) {
        const alerts = await prisma.alerts.findMany({
            where: { user_id: userId, status: "pending" },
            orderBy: { created_at: "desc" },
        });
        return alerts.map(this.mapToDomain);
    }
    async findByDomain(domainId) {
        const alerts = await prisma.alerts.findMany({
            where: { domain_id: domainId },
            orderBy: { created_at: "desc" },
        });
        return alerts.map(this.mapToDomain);
    }
    async findAll() {
        const alerts = await prisma.alerts.findMany({
            orderBy: { created_at: "desc" },
        });
        return alerts.map(this.mapToDomain);
    }
    async findRecentByType(type, since) {
        const alerts = await prisma.alerts.findMany({
            where: {
                type,
                created_at: { gte: since },
            },
            orderBy: { created_at: "desc" },
        });
        return alerts.map(this.mapToDomain);
    }
    async create(alert) {
        const created = await prisma.alerts.create({
            data: {
                user_id: alert.userId,
                domain_id: alert.domainId ?? null,
                type: alert.type,
                message: alert.message,
                status: alert.status,
            },
        });
        return this.mapToDomain(created);
    }
    async updateStatus(id, status) {
        const updated = await prisma.alerts.update({
            where: { id },
            data: {
                status,
                read_at: status === "read" ? new Date() : undefined,
            },
        });
        return this.mapToDomain(updated);
    }
    async delete(id) {
        await prisma.alerts.delete({
            where: { id },
        });
    }
    /**
     * Map database model to domain entity
     */
    mapToDomain(alert) {
        return {
            id: alert.id,
            domainId: alert.domain_id ?? undefined,
            userId: alert.user_id,
            type: alert.type,
            message: alert.message,
            status: alert.status,
            createdAt: alert.created_at,
            readAt: alert.read_at ?? undefined,
        };
    }
}
//# sourceMappingURL=AlertRepository.js.map