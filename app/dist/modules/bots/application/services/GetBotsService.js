/**
 * GetBotsService - Use case for listing registered bots
 */
export class GetBotsService {
    botRepository;
    constructor(botRepository) {
        this.botRepository = botRepository;
    }
    async execute() {
        return this.botRepository.findAll();
    }
}
//# sourceMappingURL=GetBotsService.js.map