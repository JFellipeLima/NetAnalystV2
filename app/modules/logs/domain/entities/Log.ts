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

export class Log implements LogEntity {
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

  constructor(log: LogEntity) {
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
  isSuccessful(): boolean {
    return this.statusCode >= 200 && this.statusCode < 300;
  }

  /**
   * Check if log represents an error.
   * statusCode 0 means the domain was unreachable (network error).
   */
  isError(): boolean {
    return this.statusCode === 0 || this.statusCode >= 400;
  }
}
