/**
 * Log Entity - Core domain entity for monitoring logs
 */
export interface LogEntity {
    id: number;
    domainId: number;
    statusCode: number;
    latencyMs: number;
    method: string;
    date: Date;
    dnsMs?: number;
    connectMs?: number;
    tlsMs?: number;
    ttfbMs?: number;
    tlsVersion?: string;
    tlsIssuer?: string;
    serverHeader?: string;
    cdnHeader?: string;
    ageHeader?: string;
    botIP?: string;
    redirectChain?: number[];
    redirectFinalURL?: string;
    ipFamilyUsed?: string;
    dnsTimeout?: boolean;
}
export declare class Log implements LogEntity {
    id: number;
    domainId: number;
    statusCode: number;
    latencyMs: number;
    method: string;
    date: Date;
    dnsMs?: number;
    connectMs?: number;
    tlsMs?: number;
    ttfbMs?: number;
    tlsVersion?: string;
    tlsIssuer?: string;
    serverHeader?: string;
    cdnHeader?: string;
    ageHeader?: string;
    botIP?: string;
    redirectChain?: number[];
    redirectFinalURL?: string;
    ipFamilyUsed?: string;
    dnsTimeout?: boolean;
    constructor(log: LogEntity);
    /**
     * Check if log represents a successful request
     */
    isSuccessful(): boolean;
    /**
     * Check if log represents an error.
     * statusCode 0 means the domain was unreachable (network error).
     */
    isError(): boolean;
}
//# sourceMappingURL=Log.d.ts.map