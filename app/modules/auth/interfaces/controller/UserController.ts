/**
 * UserController - HTTP adapter for User operations
 */

import type { Request, Response } from "express"
import type { CreateUserService } from "../../application/services/CreateUserService.js"
import type { GetUserService } from "../../application/services/GetUserService.js"
import type { GetAllUsersService } from "../../application/services/GetAllUsersService.js"
import type { UpdateUserService } from "../../application/services/UpdateUserService.js"
import type { DeleteUserService } from "../../application/services/DeleteUserService.js"
import type { LoginService } from "../../application/services/LoginService.js"
import { ok, created } from "../../../../shared/utils/httpHelpers.js"
import { Errors } from "../../../../shared/errors/AppError.js"

export class UserController {
  constructor(
    private createUserService: CreateUserService,
    private getUserService: GetUserService,
    private getAllUsersService: GetAllUsersService,
    private updateUserService: UpdateUserService,
    private deleteUserService: DeleteUserService,
    private loginService: LoginService
  ) {}

  async login(_req: Request, res: Response): Promise<void> {
    const { email, passkey } = res.locals.body
    const result = await this.loginService.execute({ email, passkey })
    ok(res, result)
  }

  async createUser(_req: Request, res: Response): Promise<void> {
    const user = res.locals.body
    const result = await this.createUserService.execute(user)
    created(res, result)
  }

  async getUser(_req: Request, res: Response): Promise<void> {
    const { email } = res.locals.params
    this.assertOwnership(_req, email)
    const user = await this.getUserService.execute(email)
    ok(res, user)
  }

  async getAllUsers(_req: Request, res: Response): Promise<void> {
    const users = await this.getAllUsersService.execute()
    ok(res, users)
  }

  async updateUser(req: Request, res: Response): Promise<void> {
    const { email, ...data } = res.locals.body
    this.assertOwnership(req, email)
    const updated = await this.updateUserService.execute(email, data)
    ok(res, updated)
  }

  async deleteUser(req: Request, res: Response): Promise<void> {
    const { email } = res.locals.params
    this.assertOwnership(req, email)
    await this.deleteUserService.execute(email)
    ok(res, { message: "User deleted successfully" })
  }

  private assertOwnership(req: Request, email: string): void {
    if (req.user?.email !== email) {
      throw Errors.forbidden("You can only manage your own account")
    }
  }
}
