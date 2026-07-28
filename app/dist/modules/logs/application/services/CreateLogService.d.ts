/**
 * CreateLogService - Use case for creating log entries
 *
 * When a log represents an error (status 0 = unreachable, or >= 400),
 * the service fans out alerts to the domain owners without blocking
 * the bot's response.
 */
import type { ILogRepository } from "../../domain/interfaces/ILogRepository.js";
import type { IDomainRepository } from "../../../auth/domain/interfaces/IDomainRepository.js";
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js";
import type { IBotRepository } from "../../../bots/domain/interfaces/IBotRepository.js";
import type { SendAlertService } from "../../../alerts/application/services/SendAlertService.js";
interface CreateLogRequestDTO {
    domainId: number;
    statusCode: number;
    latencyMs: number;
    method?: string;
    timings?: {
        dnsMs?: number;
        connectMs?: number;
        tlsMs?: number;
        ttfbMs?: number;
    };
    tls?: {
        version?: string;
        issuer?: string;
    };
    serverHeader?: string;
    cdnHeader?: string;
    ageHeader?: string;
    botIP?: string;
    redirectChain?: number[];
    redirectFinalURL?: string;
    ipFamilyUsed?: string;
    dnsTimeout?: boolean;
}
export declare class CreateLogService {
    private logRepository;
    private domainRepository;
    private userRepository;
    private botRepository;
    private sendAlertService;
    constructor(logRepository: ILogRepository, domainRepository: IDomainRepository, userRepository: IUserRepository, botRepository: IBotRepository, sendAlertService: SendAlertService);
    execute(request: CreateLogRequestDTO): Promise<void>;
    private touchBotLastSeen;
    private alertOwners;
}
export {};
//# sourceMappingURL=CreateLogService.d.ts.map