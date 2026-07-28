/**
 * GetUserDomainsService - Use case for retrieving the authenticated user's domains
 */
export class GetUserDomainsService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(userId) {
        return this.userRepository.findUserDomainEntities(userId);
    }
}
//# sourceMappingURL=GetUserDomainsService.js.map