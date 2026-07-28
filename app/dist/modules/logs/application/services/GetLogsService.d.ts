/**
 * GetLogsService - Use case for retrieving logs
 */
import type { ILogRepository } from "../../domain/interfaces/ILogRepository.js";
import type { GetLogsRequestDTO, LogResponseDTO } from "../dtos/GetLogsDTO.js";
export declare class GetLogsService {
    private logRepository;
    constructor(logRepository: ILogRepository);
    execute(request: GetLogsRequestDTO): Promise<LogResponseDTO[]>;
}
//# sourceMappingURL=GetLogsService.d.ts.map