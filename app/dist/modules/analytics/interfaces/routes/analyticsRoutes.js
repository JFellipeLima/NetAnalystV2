/**
 * Analytics Routes (client-facing)
 */
import { Router } from "express";
import { z } from "zod";
import { AnalyticsController } from "../controller/AnalyticsController.js";
import { AnalyticsService } from "../../application/services/AnalyticsService.js";
import { AnalyticsRepository } from "../../infra/repositories/AnalyticsRepository.js";
import { UserRepository } from "../../../auth/infra/repositories/UserRepository.js";
import { createAuthMiddleware } from "../../../../shared/middlewares/authMiddleware.js";
import { validate } from "../../../../shared/middlewares/validationMiddleware.js";
import { HoursQuerySchema } from "../../../bots/infra/schemas/BotSchema.js";
const DomainIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});
const router = Router();
// Initialize dependencies
const analyticsRepository = new AnalyticsRepository();
const userRepository = new UserRepository();
const analyticsService = new AnalyticsService(analyticsRepository);
const analyticsController = new AnalyticsController(analyticsService, userRepository);
// Middlewares
const authMiddleware = createAuthMiddleware();
const hoursQuerySchema = { query: HoursQuerySchema };
// Protected analytics routes
router.get("/domain/:id/summary", authMiddleware, validate({ params: DomainIdParamsSchema, ...hoursQuerySchema }), (req, res) => analyticsController.summary(req, res));
router.get("/domain/:id/composition", authMiddleware, validate({ params: DomainIdParamsSchema, ...hoursQuerySchema }), (req, res) => analyticsController.composition(req, res));
router.get("/domain/:id/by-region", authMiddleware, validate({ params: DomainIdParamsSchema, ...hoursQuerySchema }), (req, res) => analyticsController.byRegion(req, res));
router.get("/domain/:id/infra", authMiddleware, validate({ params: DomainIdParamsSchema, ...hoursQuerySchema }), (req, res) => analyticsController.infra(req, res));
export default router;
//# sourceMappingURL=analyticsRoutes.js.map