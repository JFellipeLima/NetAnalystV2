/**
 * CreateAlertService - Use case for creating alerts
 */

import { Alert } from "../../domain/entities/Alert.js"
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js"
import type { CreateAlertDTO, AlertResponseDTO } from "../dtos/AlertsDTO.js"

export class CreateAlertService {
  constructor(private alertRepository: IAlertRepository) {}

  async execute(request: CreateAlertDTO): Promise<AlertResponseDTO> {
    const alert = await this.alertRepository.create({
      domainId: request.domainId,
      userId: request.userId,
      type: request.type,
      message: request.message,
      status: "pending",
      createdAt: new Date(),
    })

    const alertEntity = new Alert(alert)

    return {
      id: alert.id,
      domainId: alert.domainId,
      userId: alert.userId,
      type: alert.type,
      message: alert.message,
      status: alert.status,
      createdAt: alert.createdAt,
      readAt: alert.readAt,
      isPending: alertEntity.isPending(),
    }
  }
}
