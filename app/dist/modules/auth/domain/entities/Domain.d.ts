/**
 * Domain Entity - Core domain entity for monitored domains owned by users
 */
export interface DomainEntity {
    id: number;
    url: string;
    active: boolean;
    lastCheck: Date;
}
export declare class Domain implements DomainEntity {
    id: number;
    url: string;
    active: boolean;
    lastCheck: Date;
    constructor(domain: DomainEntity);
    /**
     * Check if domain is being monitored
     */
    isMonitored(): boolean;
    /**
     * Pause monitoring
     */
    pauseMonitoring(): void;
    /**
     * Resume monitoring
     */
    resumeMonitoring(): void;
}
//# sourceMappingURL=Domain.d.ts.map