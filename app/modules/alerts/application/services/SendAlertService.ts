/**
 * SendAlertService - Use case for sending alerts via email
 */

import { EmailService } from "../../../../shared/services/EmailService.js"
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js"
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js"
import type { AlertEntity, AlertType } from "../../domain/entities/Alert.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export interface SendAlertDTO {
  userId: number
  domainId?: number
  domainUrl: string
  statusCode: number
  type: AlertType
  message: string
}

export class SendAlertService {
  private emailService = new EmailService()

  constructor(
    private alertRepository: IAlertRepository,
    private userRepository: IUserRepository
  ) {}

  async execute(request: SendAlertDTO): Promise<AlertEntity> {
    // Get user to get email
    const user = await this.userRepository.findById(request.userId)
    if (!user) {
      throw Errors.notFound("User not found")
    }

    // Create alert in database
    const alert = await this.alertRepository.create({
      domainId: request.domainId,
      userId: request.userId,
      type: request.type,
      message: request.message,
      status: "pending",
      createdAt: new Date(),
    })

    // Send email alert
    try {
      await this.emailService.sendAlertEmail(
        user.email,
        request.domainUrl,
        request.statusCode,
        request.message
      )

      return await this.alertRepository.updateStatus(alert.id, "sent")
    } catch (error) {
      console.error("Failed to send alert email:", error)
      // Continue even if email fails - alert stays pending in DB
      return alert
    }
  }
}
