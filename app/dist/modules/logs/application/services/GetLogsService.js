/**
 * GetLogsService - Use case for retrieving logs
 */
import { Log } from "../../domain/entities/Log.js";
export class GetLogsService {
    logRepository;
    constructor(logRepository) {
        this.logRepository = logRepository;
    }
    async execute(request) {
        // If domainId is 0, fetch all logs
        const logs = request.domainId === 0
            ? await this.logRepository.findAll()
            : await this.logRepository.findByDomain(request.domainId);
        // Sort by date descending
        logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        // Convert to DTOs with computed properties
        return logs.map((log) => {
            const logEntity = new Log(log);
            return {
                id: log.id,
                domainId: log.domainId,
                statusCode: log.statusCode,
                latencyMs: log.latencyMs,
                method: log.method,
                date: log.date,
                dnsMs: log.dnsMs,
                connectMs: log.connectMs,
                tlsMs: log.tlsMs,
                ttfbMs: log.ttfbMs,
                tlsVersion: log.tlsVersion,
                tlsIssuer: log.tlsIssuer,
                serverHeader: log.serverHeader,
                cdnHeader: log.cdnHeader,
                ageHeader: log.ageHeader,
                botIP: log.botIP,
                redirectChain: log.redirectChain,
                isSuccessful: logEntity.isSuccessful(),
                isError: logEntity.isError(),
            };
        });
    }
}
//# sourceMappingURL=GetLogsService.js.map