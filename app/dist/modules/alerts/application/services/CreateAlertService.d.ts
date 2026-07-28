/**
 * CreateAlertService - Use case for creating alerts
 */
import type { IAlertRepository } from "../../domain/interfaces/IAlertRepository.js";
import type { CreateAlertDTO, AlertResponseDTO } from "../dtos/AlertsDTO.js";
export declare class CreateAlertService {
    private alertRepository;
    constructor(alertRepository: IAlertRepository);
    execute(request: CreateAlertDTO): Promise<AlertResponseDTO>;
}
//# sourceMappingURL=CreateAlertService.d.ts.map