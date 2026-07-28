import type { Response } from "express"
import type { ApiResponse } from "../types/index.js"

export function ok<T>(res: Response, data: T, meta?: Record<string, unknown>): void {
  const response: ApiResponse<T> = { data, meta }
  res.status(200).json(response)
}

export function created<T>(res: Response, data: T): void {
  const response: ApiResponse<T> = { data }
  res.status(201).json(response)
}

export function noContent(res: Response): void {
  res.status(204).send()
}

export function badRequest(
  res: Response,
  message: string,
  details?: Record<string, unknown>
): void {
  const response: ApiResponse = { error: { code: "BAD_REQUEST", message, details } }
  res.status(400).json(response)
}

export function unauthorized(res: Response, message = "Unauthorized"): void {
  const response: ApiResponse = { error: { code: "UNAUTHORIZED", message } }
  res.status(401).json(response)
}

export function forbidden(res: Response, message = "Forbidden"): void {
  const response: ApiResponse = { error: { code: "FORBIDDEN", message } }
  res.status(403).json(response)
}

export function notFound(res: Response, message = "Resource not found"): void {
  const response: ApiResponse = { error: { code: "NOT_FOUND", message } }
  res.status(404).json(response)
}

export function conflict(res: Response, message: string): void {
  const response: ApiResponse = { error: { code: "CONFLICT", message } }
  res.status(409).json(response)
}

export function internalError(res: Response, message = "Internal server error"): void {
  const response: ApiResponse = { error: { code: "INTERNAL_ERROR", message } }
  res.status(500).json(response)
}

export function serviceUnavailable(res: Response, message: string): void {
  const response: ApiResponse = { error: { code: "SERVICE_UNAVAILABLE", message } }
  res.status(503).json(response)
}
