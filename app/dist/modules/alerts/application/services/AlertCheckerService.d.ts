/**
 * AlertCheckerService - Periodic checks for latency, regional degradation and bot health
 */
import type { SendAlertService } from "./SendAlertService.js";
import type { IDomainRepository } from "../../../auth/domain/interfaces/IDomainRepository.js";
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js";
import type { IBotRepository } from "../../../bots/domain/interfaces/IBotRepository.js";
import type { ILogRepository } from "../../../logs/domain/interfaces/ILogRepository.js";
import type { AnalyticsService } from "../../../analytics/application/services/AnalyticsService.js";
export declare class AlertCheckerService {
    private sendAlertService;
    private domainRepository;
    private userRepository;
    private botRepository;
    private logRepository;
    private analyticsService;
    private inactiveBotAlertsSent;
    constructor(sendAlertService: SendAlertService, domainRepository: IDomainRepository, userRepository: IUserRepository, botRepository: IBotRepository, logRepository: ILogRepository, analyticsService: AnalyticsService);
    runAllChecks(): Promise<void>;
    private checkLatencyAlerts;
    private checkLatencyForDomain;
    private checkRegionalDegradation;
    private checkRegionalDegradationForDomain;
    private checkBotHealth;
    private average;
    private standardDeviation;
}
//# sourceMappingURL=AlertCheckerService.d.ts.map