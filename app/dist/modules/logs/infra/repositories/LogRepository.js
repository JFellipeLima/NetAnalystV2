/**
 * LogRepository - Adapter for Log persistence using Prisma
 */
import prisma from "../../../../lib/prisma.js";
export class LogRepository {
    async findByDomain(domainId) {
        const logs = await prisma.logs.findMany({
            where: {
                domain_id: domainId,
            },
            orderBy: { date: "desc" },
        });
        return logs.map(this.mapToDomain);
    }
    async findAll() {
        const logs = await prisma.logs.findMany({
            orderBy: { date: "desc" },
        });
        return logs.map(this.mapToDomain);
    }
    async findByDomainPaginated(domainId, page, limit) {
        const skip = (page - 1) * limit;
        const logs = await prisma.logs.findMany({
            where: {
                domain_id: domainId,
            },
            skip,
            take: limit,
            orderBy: { date: "desc" },
        });
        return logs.map(this.mapToDomain);
    }
    async create(log) {
        const created = await prisma.logs.create({
            data: {
                domain_id: log.domainId,
                status_code: log.statusCode,
                latency_ms: log.latencyMs,
                method: log.method,
                date: log.date,
                dns_ms: log.dnsMs,
                connect_ms: log.connectMs,
                tls_ms: log.tlsMs,
                ttfb_ms: log.ttfbMs,
                tls_version: log.tlsVersion,
                tls_issuer: log.tlsIssuer,
                server_header: log.serverHeader,
                cdn_header: log.cdnHeader,
                age_header: log.ageHeader,
                bot_ip: log.botIP,
                redirect_chain: log.redirectChain,
                redirect_final_url: log.redirectFinalURL,
                ip_family_used: log.ipFamilyUsed,
                dns_timeout: log.dnsTimeout,
            },
        });
        return this.mapToDomain(created);
    }
    async findByDomainAndDateRange(domainId, startDate, endDate) {
        const logs = await prisma.logs.findMany({
            where: {
                domain_id: domainId,
                date: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            orderBy: { date: "desc" },
        });
        return logs.map(this.mapToDomain);
    }
    /**
     * Map database model to domain entity
     */
    mapToDomain(log) {
        return {
            id: log.id,
            domainId: log.domain_id,
            statusCode: log.status_code,
            latencyMs: log.latency_ms,
            method: log.method,
            date: log.date,
            dnsMs: log.dns_ms,
            connectMs: log.connect_ms,
            tlsMs: log.tls_ms,
            ttfbMs: log.ttfb_ms,
            tlsVersion: log.tls_version,
            tlsIssuer: log.tls_issuer,
            serverHeader: log.server_header,
            cdnHeader: log.cdn_header,
            ageHeader: log.age_header,
            botIP: log.bot_ip,
            redirectChain: log.redirect_chain,
            redirectFinalURL: log.redirect_final_url,
            ipFamilyUsed: log.ip_family_used,
            dnsTimeout: log.dns_timeout,
        };
    }
}
//# sourceMappingURL=LogRepository.js.map