import type { Request, Response, NextFunction } from "express"
import { AuthenticationService } from "../../modules/auth/application/services/AuthenticationService.js"
import { UserRepository } from "../../modules/auth/infra/repositories/UserRepository.js"
import { Errors } from "../errors/AppError.js"

export function createAuthMiddleware(): (
  req: Request,
  res: Response,
  next: NextFunction
) => void {
  const userRepository = new UserRepository()
  const authService = new AuthenticationService(userRepository)

  return (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      next(Errors.unauthorized("Missing or invalid authorization header"))
      return
    }

    try {
      const token = authHeader.substring(7)
      req.user = authService.verifyToken(token)
      next()
    } catch (error) {
      next(error)
    }
  }
}
