/**
 * GetUserAlertsService - Use case for retrieving user alerts
 */
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js";
import type { GetUserAlertsDTO, AlertResponseDTO } from "../dtos/AlertsDTO.js";
export declare class GetUserAlertsService {
    private alertRepository;
    constructor(alertRepository: IAlertRepository);
    execute(request: GetUserAlertsDTO): Promise<AlertResponseDTO[]>;
}
//# sourceMappingURL=GetUserAlertsService.d.ts.map