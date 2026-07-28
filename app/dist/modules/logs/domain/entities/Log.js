/**
 * Log Entity - Core domain entity for monitoring logs
 */
export class Log {
    id;
    domainId;
    statusCode;
    latencyMs;
    method;
    date;
    dnsMs;
    connectMs;
    tlsMs;
    ttfbMs;
    tlsVersion;
    tlsIssuer;
    serverHeader;
    cdnHeader;
    ageHeader;
    botIP;
    redirectChain;
    redirectFinalURL;
    ipFamilyUsed;
    dnsTimeout;
    constructor(log) {
        this.id = log.id;
        this.domainId = log.domainId;
        this.statusCode = log.statusCode;
        this.latencyMs = log.latencyMs;
        this.method = log.method;
        this.date = log.date;
        this.dnsMs = log.dnsMs;
        this.connectMs = log.connectMs;
        this.tlsMs = log.tlsMs;
        this.ttfbMs = log.ttfbMs;
        this.tlsVersion = log.tlsVersion;
        this.tlsIssuer = log.tlsIssuer;
        this.serverHeader = log.serverHeader;
        this.cdnHeader = log.cdnHeader;
        this.ageHeader = log.ageHeader;
        this.botIP = log.botIP;
        this.redirectChain = log.redirectChain;
        this.redirectFinalURL = log.redirectFinalURL;
        this.ipFamilyUsed = log.ipFamilyUsed;
        this.dnsTimeout = log.dnsTimeout;
    }
    /**
     * Check if log represents a successful request
     */
    isSuccessful() {
        return this.statusCode >= 200 && this.statusCode < 300;
    }
    /**
     * Check if log represents an error.
     * statusCode 0 means the domain was unreachable (network error).
     */
    isError() {
        return this.statusCode === 0 || this.statusCode >= 400;
    }
}
//# sourceMappingURL=Log.js.map