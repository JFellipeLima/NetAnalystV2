/**
 * SendAlertService - Use case for sending alerts via email
 */
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js";
import type { IUserRepository } from "../../../auth/domain/interfaces/IUserRepository.js";
import type { AlertEntity, AlertType } from "../../domain/entities/Alert.js";
export interface SendAlertDTO {
    userId: number;
    domainId?: number;
    domainUrl: string;
    statusCode: number;
    type: AlertType;
    message: string;
}
export declare class SendAlertService {
    private alertRepository;
    private userRepository;
    private emailService;
    constructor(alertRepository: IAlertRepository, userRepository: IUserRepository);
    execute(request: SendAlertDTO): Promise<AlertEntity>;
}
//# sourceMappingURL=SendAlertService.d.ts.map