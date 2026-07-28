/**
 * Data Transfer Objects for Logs
 */
export interface GetLogsRequestDTO {
    domainId: number;
    page?: number;
    limit?: number;
}
export interface LogResponseDTO {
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
    isSuccessful: boolean;
    isError: boolean;
}
//# sourceMappingURL=GetLogsDTO.d.ts.map