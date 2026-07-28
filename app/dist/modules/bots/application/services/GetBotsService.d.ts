/**
 * GetBotsService - Use case for listing registered bots
 */
import type { IBotRepository } from "../../domain/interfaces/IBotRepository.js";
import type { BotEntity } from "../../domain/entities/Bot.js";
export declare class GetBotsService {
    private botRepository;
    constructor(botRepository: IBotRepository);
    execute(): Promise<BotEntity[]>;
}
//# sourceMappingURL=GetBotsService.d.ts.map