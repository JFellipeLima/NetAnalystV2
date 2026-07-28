/**
 * Data Transfer Objects for Analytics
 */
export interface DomainSummaryResult {
    uptimePercent: number;
    p50Latency: number;
    p95Latency: number;
    p99Latency: number;
    totalChecks: number;
    successfulChecks: number;
    errorChecks: number;
}
export interface CompositionItem {
    region: string;
    avgDnsMs: number;
    avgConnectMs: number;
    avgTlsMs: number;
    avgLatencyMs: number;
    serverThinkTime: number;
}
export interface CompositionResult {
    region: string;
    avgDnsMs: number;
    avgConnectMs: number;
    avgTlsMs: number;
    avgLatencyMs: number;
    serverThinkTime: number;
}
export interface ByRegionResult {
    region: string;
    uptimePercent: number;
    avgLatencyMs: number;
    totalChecks: number;
}
export interface InfraResult {
    tlsVersion: string | null;
    tlsIssuer: string | null;
    serverHeader: string | null;
    cdnDetected: boolean;
    cdnProvider: string | null;
}
//# sourceMappingURL=AnalyticsDTOs.d.ts.map