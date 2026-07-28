/**
 * Domain Entity - Core domain entity for monitored domains owned by users
 */
export class Domain {
    id;
    url;
    active;
    lastCheck;
    constructor(domain) {
        this.id = domain.id;
        this.url = domain.url;
        this.active = domain.active;
        this.lastCheck = domain.lastCheck;
    }
    /**
     * Check if domain is being monitored
     */
    isMonitored() {
        return this.active;
    }
    /**
     * Pause monitoring
     */
    pauseMonitoring() {
        this.active = false;
    }
    /**
     * Resume monitoring
     */
    resumeMonitoring() {
        this.active = true;
    }
}
//# sourceMappingURL=Domain.js.map