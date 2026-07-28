/**
 * UserController - HTTP adapter for User operations
 */
import type { Request, Response } from "express";
import type { CreateUserService } from "../../application/services/CreateUserService.js";
import type { GetUserService } from "../../application/services/GetUserService.js";
import type { GetAllUsersService } from "../../application/services/GetAllUsersService.js";
import type { UpdateUserService } from "../../application/services/UpdateUserService.js";
import type { DeleteUserService } from "../../application/services/DeleteUserService.js";
import type { LoginService } from "../../application/services/LoginService.js";
export declare class UserController {
    private createUserService;
    private getUserService;
    private getAllUsersService;
    private updateUserService;
    private deleteUserService;
    private loginService;
    constructor(createUserService: CreateUserService, getUserService: GetUserService, getAllUsersService: GetAllUsersService, updateUserService: UpdateUserService, deleteUserService: DeleteUserService, loginService: LoginService);
    login(_req: Request, res: Response): Promise<void>;
    createUser(_req: Request, res: Response): Promise<void>;
    getUser(_req: Request, res: Response): Promise<void>;
    getAllUsers(_req: Request, res: Response): Promise<void>;
    updateUser(req: Request, res: Response): Promise<void>;
    deleteUser(req: Request, res: Response): Promise<void>;
    private assertOwnership;
}
//# sourceMappingURL=UserController.d.ts.map