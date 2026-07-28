/**
 * AnalyticsRepository - Adapter for analytics raw SQL queries
 */

import prisma from "../../../../lib/prisma.js"
import type { IAnalyticsRepository } from "../../domain/interfaces/IAnalyticsRepository.js"
import type {
  DomainSummaryResult,
  CompositionResult,
  ByRegionResult,
  InfraResult,
} from "../../application/dtos/AnalyticsDTOs.js"

export class AnalyticsRepository implements IAnalyticsRepository {
  async getDomainSummary(
    domainId: number,
    hours: number
  ): Promise<DomainSummaryResult | null> {
    const rows = await prisma.$queryRaw<Array<{
      uptime_percent: number | null
      p50_latency: number | null
      p95_latency: number | null
      p99_latency: number | null
      total_checks: number
      successful_checks: number
      error_checks: number
    }>>`
      SELECT
        (COUNT(*) FILTER (WHERE status_code BETWEEN 200 AND 399) * 100.0 / NULLIF(COUNT(*), 0))::float AS uptime_percent,
        PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY latency_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS p50_latency,
        PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY latency_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS p95_latency,
        PERCENTILE_CONT(0.99) WITHIN GROUP (ORDER BY latency_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS p99_latency,
        COUNT(*)::int AS total_checks,
        COUNT(*) FILTER (WHERE status_code BETWEEN 200 AND 399)::int AS successful_checks,
        COUNT(*) FILTER (WHERE status_code = 0 OR status_code >= 400)::int AS error_checks
      FROM logs
      WHERE domain_id = ${domainId}
        AND date >= now() - (${hours} * interval '1 hour')
    `

    if (!rows.length) {
      return null
    }

    const row = rows[0]!
    return {
      uptimePercent: Number(row.uptime_percent ?? 0),
      p50Latency: Number(row.p50_latency ?? 0),
      p95Latency: Number(row.p95_latency ?? 0),
      p99Latency: Number(row.p99_latency ?? 0),
      totalChecks: Number(row.total_checks),
      successfulChecks: Number(row.successful_checks),
      errorChecks: Number(row.error_checks),
    }
  }

  async getDomainComposition(
    domainId: number,
    hours: number
  ): Promise<CompositionResult[]> {
    const rows = await prisma.$queryRaw<Array<{
      region: string
      avg_dns_ms: number | null
      avg_connect_ms: number | null
      avg_tls_ms: number | null
      avg_latency_ms: number | null
      server_think_time: number | null
    }>>`
      SELECT
        COALESCE(bots.region, 'unknown') AS region,
        AVG(dns_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS avg_dns_ms,
        AVG(connect_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS avg_connect_ms,
        AVG(tls_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS avg_tls_ms,
        AVG(latency_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS avg_latency_ms,
        AVG(ttfb_ms - dns_ms - connect_ms - tls_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS server_think_time
      FROM logs
      LEFT JOIN bots ON logs.bot_ip = bots.ip
      WHERE logs.domain_id = ${domainId}
        AND logs.date >= now() - (${hours} * interval '1 hour')
      GROUP BY COALESCE(bots.region, 'unknown')
      ORDER BY region
    `

    return rows.map((row) => ({
      region: row.region,
      avgDnsMs: Number(row.avg_dns_ms ?? 0),
      avgConnectMs: Number(row.avg_connect_ms ?? 0),
      avgTlsMs: Number(row.avg_tls_ms ?? 0),
      avgLatencyMs: Number(row.avg_latency_ms ?? 0),
      serverThinkTime: Number(row.server_think_time ?? 0),
    }))
  }

  async getDomainByRegion(
    domainId: number,
    hours: number
  ): Promise<ByRegionResult[]> {
    const rows = await prisma.$queryRaw<Array<{
      region: string
      uptime_percent: number | null
      avg_latency_ms: number | null
      total_checks: number
    }>>`
      SELECT
        COALESCE(bots.region, 'unknown') AS region,
        (COUNT(*) FILTER (WHERE status_code BETWEEN 200 AND 399) * 100.0 / NULLIF(COUNT(*), 0))::float AS uptime_percent,
        AVG(latency_ms) FILTER (WHERE status_code != 0 AND status_code < 400) AS avg_latency_ms,
        COUNT(*)::int AS total_checks
      FROM logs
      LEFT JOIN bots ON logs.bot_ip = bots.ip
      WHERE logs.domain_id = ${domainId}
        AND logs.date >= now() - (${hours} * interval '1 hour')
      GROUP BY COALESCE(bots.region, 'unknown')
      ORDER BY region
    `

    return rows.map((row) => ({
      region: row.region,
      uptimePercent: Number(row.uptime_percent ?? 0),
      avgLatencyMs: Number(row.avg_latency_ms ?? 0),
      totalChecks: Number(row.total_checks),
    }))
  }

  async getDomainInfra(
    domainId: number,
    hours: number
  ): Promise<InfraResult | null> {
    const rows = await prisma.$queryRaw<Array<{
      tls_version: string | null
      tls_issuer: string | null
      server_header: string | null
      cdn_detected: boolean
      cdn_header_sample: string | null
    }>>`
      WITH non_error_logs AS (
        SELECT *
        FROM logs
        WHERE domain_id = ${domainId}
          AND date >= now() - (${hours} * interval '1 hour')
          AND status_code != 0
          AND status_code < 400
      ),
      mode_tls_version AS (
        SELECT tls_version
        FROM non_error_logs
        WHERE tls_version IS NOT NULL
        GROUP BY tls_version
        ORDER BY COUNT(*) DESC
        LIMIT 1
      ),
      mode_tls_issuer AS (
        SELECT tls_issuer
        FROM non_error_logs
        WHERE tls_issuer IS NOT NULL
        GROUP BY tls_issuer
        ORDER BY COUNT(*) DESC
        LIMIT 1
      ),
      mode_server_header AS (
        SELECT server_header
        FROM non_error_logs
        WHERE server_header IS NOT NULL
        GROUP BY server_header
        ORDER BY COUNT(*) DESC
        LIMIT 1
      ),
      cdn_info AS (
        SELECT
          bool_or(cdn_header IS NOT NULL AND cdn_header != '') AS cdn_detected,
          (array_agg(cdn_header ORDER BY date DESC) FILTER (WHERE cdn_header IS NOT NULL AND cdn_header != ''))[1] AS cdn_header_sample
        FROM non_error_logs
      )
      SELECT
        (SELECT tls_version FROM mode_tls_version) AS tls_version,
        (SELECT tls_issuer FROM mode_tls_issuer) AS tls_issuer,
        (SELECT server_header FROM mode_server_header) AS server_header,
        cdn_detected,
        cdn_header_sample
      FROM cdn_info
    `

    if (!rows.length) {
      return null
    }

    const row = rows[0]!
    return {
      tlsVersion: row.tls_version ?? null,
      tlsIssuer: row.tls_issuer ?? null,
      serverHeader: row.server_header ?? null,
      cdnDetected: row.cdn_detected ?? false,
      cdnProvider: this.extractCdnProvider(row.cdn_header_sample),
    }
  }

  private extractCdnProvider(cdnHeader: string | null): string | null {
    if (!cdnHeader) {
      return null
    }

    const lower = cdnHeader.toLowerCase()
    if (lower.includes("cloudfront")) return "cloudfront"
    if (lower.includes("cloudflare")) return "cloudflare"
    if (lower.includes("fastly")) return "fastly"
    if (lower.includes("akamai")) return "akamai"
    if (lower.includes("keycdn")) return "keycdn"
    if (lower.includes("maxcdn")) return "maxcdn"
    if (lower.includes("bunnycdn")) return "bunnycdn"
    if (lower.includes("imgix")) return "imgix"
    if (lower.includes("cdn77")) return "cdn77"
    if (lower.includes("stackpath")) return "stackpath"

    return null
  }
}
