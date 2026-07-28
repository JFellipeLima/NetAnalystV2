import type { Request, Response, NextFunction } from "express"
import { ZodType } from "zod"

interface Schema {
    body?: ZodType<any>
    params?: ZodType<any>
    query?: ZodType<any>
}

export const validate = (schema: Schema) => (req: Request, res: Response, next: NextFunction) => {
    try {
        if (schema.body) {
            res.locals.body = schema.body.parse(req.body)
        }
        if (schema.params) {
            res.locals.params = schema.params.parse(req.params)
        }
        if (schema.query) {
            res.locals.query = schema.query.parse(req.query)
        }
        next()
    } catch (error) {
        next(error)
    }
}
