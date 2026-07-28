import { timingSafeEqual } from "node:crypto"
import type { Request, Response, NextFunction } from "express"
import { Errors } from "../errors/AppError.js"

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB)
}

/**
 * Protects machine-to-machine (bot) endpoints with a shared API key
 * sent in the `x-api-key` header. Fails closed when BOT_API_KEY is not set.
 */
export function createApiKeyMiddleware(): (
  req: Request,
  res: Response,
  next: NextFunction
) => void {
  return (req: Request, _res: Response, next: NextFunction) => {
    const configuredKey = process.env.BOT_API_KEY

    if (!configuredKey) {
      next(Errors.serviceUnavailable("Bot endpoints are disabled: BOT_API_KEY is not configured"))
      return
    }

    const providedKey = req.headers["x-api-key"]
    if (typeof providedKey !== "string" || !safeEqual(providedKey, configuredKey)) {
      next(Errors.unauthorized("Invalid or missing API key"))
      return
    }

    next()
  }
}
