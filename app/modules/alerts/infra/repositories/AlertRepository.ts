/**
 * AlertRepository - Adapter for Alert persistence using Prisma
 */

import prisma from "../../../../lib/prisma.js"
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js"
import type { AlertEntity, AlertType } from "../../domain/entities/Alert.js"

export class AlertRepository implements IAlertRepository {
  async findByUser(userId: number): Promise<AlertEntity[]> {
    const alerts = await prisma.alerts.findMany({
      where: { user_id: userId },
      orderBy: { created_at: "desc" },
    })

    return alerts.map(this.mapToDomain)
  }

  async findPendingByUser(userId: number): Promise<AlertEntity[]> {
    const alerts = await prisma.alerts.findMany({
      where: { user_id: userId, status: "pending" },
      orderBy: { created_at: "desc" },
    })

    return alerts.map(this.mapToDomain)
  }

  async findByDomain(domainId: number): Promise<AlertEntity[]> {
    const alerts = await prisma.alerts.findMany({
      where: { domain_id: domainId },
      orderBy: { created_at: "desc" },
    })

    return alerts.map(this.mapToDomain)
  }

  async findAll(): Promise<AlertEntity[]> {
    const alerts = await prisma.alerts.findMany({
      orderBy: { created_at: "desc" },
    })

    return alerts.map(this.mapToDomain)
  }

  async findRecentByType(type: AlertType, since: Date): Promise<AlertEntity[]> {
    const alerts = await prisma.alerts.findMany({
      where: {
        type,
        created_at: { gte: since },
      },
      orderBy: { created_at: "desc" },
    })

    return alerts.map(this.mapToDomain)
  }

  async create(alert: Omit<AlertEntity, "id" | "readAt">): Promise<AlertEntity> {
    const created = await prisma.alerts.create({
      data: {
        user_id: alert.userId,
        domain_id: alert.domainId ?? null,
        type: alert.type,
        message: alert.message,
        status: alert.status,
      },
    })

    return this.mapToDomain(created)
  }

  async updateStatus(
    id: number,
    status: "pending" | "sent" | "read"
  ): Promise<AlertEntity> {
    const updated = await prisma.alerts.update({
      where: { id },
      data: {
        status,
        read_at: status === "read" ? new Date() : undefined,
      },
    })

    return this.mapToDomain(updated)
  }

  async delete(id: number): Promise<void> {
    await prisma.alerts.delete({
      where: { id },
    })
  }

  /**
   * Map database model to domain entity
   */
  private mapToDomain(alert: any): AlertEntity {
    return {
      id: alert.id,
      domainId: alert.domain_id ?? undefined,
      userId: alert.user_id,
      type: alert.type as AlertType,
      message: alert.message,
      status: alert.status,
      createdAt: alert.created_at,
      readAt: alert.read_at ?? undefined,
    }
  }
}
