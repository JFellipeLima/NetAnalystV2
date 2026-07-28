/**
 * CreateBotService - Use case for manually registering a bot
 */
import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js";
import type { BotEntity } from "../../domain/entities/Bot.js";
interface CreateBotRequestDTO {
    ip: string;
    region: string;
    operatorName?: string;
    isResidential?: boolean;
    osInfo?: string;
    version?: string;
}
export declare class CreateBotService {
    private botRepository;
    constructor(botRepository: IBotRepository);
    execute(request: CreateBotRequestDTO): Promise<BotEntity>;
}
export {};
//# sourceMappingURL=CreateBotService.d.ts.map