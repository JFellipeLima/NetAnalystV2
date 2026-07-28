/**
 * UserController - HTTP adapter for User operations
 */
import { ok, created } from "../../../../shared/utils/httpHelpers.js";
import { Errors } from "../../../../shared/errors/AppError.js";
export class UserController {
    createUserService;
    getUserService;
    getAllUsersService;
    updateUserService;
    deleteUserService;
    loginService;
    constructor(createUserService, getUserService, getAllUsersService, updateUserService, deleteUserService, loginService) {
        this.createUserService = createUserService;
        this.getUserService = getUserService;
        this.getAllUsersService = getAllUsersService;
        this.updateUserService = updateUserService;
        this.deleteUserService = deleteUserService;
        this.loginService = loginService;
    }
    async login(_req, res) {
        const { email, passkey } = res.locals.body;
        const result = await this.loginService.execute({ email, passkey });
        ok(res, result);
    }
    async createUser(_req, res) {
        const user = res.locals.body;
        const result = await this.createUserService.execute(user);
        created(res, result);
    }
    async getUser(_req, res) {
        const { email } = res.locals.params;
        this.assertOwnership(_req, email);
        const user = await this.getUserService.execute(email);
        ok(res, user);
    }
    async getAllUsers(_req, res) {
        const users = await this.getAllUsersService.execute();
        ok(res, users);
    }
    async updateUser(req, res) {
        const { email, ...data } = res.locals.body;
        this.assertOwnership(req, email);
        const updated = await this.updateUserService.execute(email, data);
        ok(res, updated);
    }
    async deleteUser(req, res) {
        const { email } = res.locals.params;
        this.assertOwnership(req, email);
        await this.deleteUserService.execute(email);
        ok(res, { message: "User deleted successfully" });
    }
    assertOwnership(req, email) {
        if (req.user?.email !== email) {
            throw Errors.forbidden("You can only manage your own account");
        }
    }
}
//# sourceMappingURL=UserController.js.map