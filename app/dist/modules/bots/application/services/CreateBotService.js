/**
 * CreateBotService - Use case for manually registering a bot
 */
import { Errors } from "../../../../shared/errors/AppError.js";
export class CreateBotService {
    botRepository;
    constructor(botRepository) {
        this.botRepository = botRepository;
    }
    async execute(request) {
        if (!request.ip || !request.region) {
            throw Errors.badRequest("IP and region are required");
        }
        const existing = await this.botRepository.findByIp(request.ip);
        if (existing) {
            throw Errors.conflict("Bot with this IP already exists");
        }
        return this.botRepository.create({
            ip: request.ip,
            region: request.region,
            operatorName: request.operatorName,
            isResidential: request.isResidential ?? true,
            osInfo: request.osInfo,
            version: request.version,
        });
    }
}
//# sourceMappingURL=CreateBotService.js.map