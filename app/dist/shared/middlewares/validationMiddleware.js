import { ZodType } from "zod";
export const validate = (schema) => (req, res, next) => {
    try {
        if (schema.body) {
            res.locals.body = schema.body.parse(req.body);
        }
        if (schema.params) {
            res.locals.params = schema.params.parse(req.params);
        }
        if (schema.query) {
            res.locals.query = schema.query.parse(req.query);
        }
        next();
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=validationMiddleware.js.map