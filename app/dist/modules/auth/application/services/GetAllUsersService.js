/**
 * GetAllUsersService - Use case for retrieving all users
 */
export class GetAllUsersService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute() {
        const users = await this.userRepository.findAll();
        return users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            active: user.active,
            createdAt: user.createdAt,
        }));
    }
}
//# sourceMappingURL=GetAllUsersService.js.map