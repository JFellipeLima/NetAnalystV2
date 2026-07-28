/**
 * Alerts Routes
 */
import { Router } from "express";
import { GetUserAlertsController } from "../controller/GetUserAlertsController.js";
import { SendAlertController } from "../controller/SendAlertController.js";
import { GetUserAlertsService } from "../../application/services/GetUserAlertsService.js";
import { SendAlertService } from "../../application/services/SendAlertService.js";
import { AlertRepository } from "../../infra/repositories/AlertRepository.js";
import { UserRepository } from "../../infra/repositories/UserRepository.js";
import { createAuthMiddleware } from "../../../../shared/middlewares/authMiddleware.js";
import { createApiKeyMiddleware } from "../../../../shared/middlewares/apiKeyMiddleware.js";
import { SendAlertSchema, UserAlertsParamsSchema } from "../../infra/schemas/AlertSchema.js";
import { validate } from "../../../../shared/middlewares/validationMiddleware.js";
const router = Router();
// Initialize dependencies
const alertRepository = new AlertRepository();
const userRepository = new UserRepository();
const getUserAlertsService = new GetUserAlertsService(alertRepository);
const sendAlertService = new SendAlertService(alertRepository, userRepository);
const getUserAlertsController = new GetUserAlertsController(getUserAlertsService);
const sendAlertController = new SendAlertController(sendAlertService);
// Middlewares
const authMiddleware = createAuthMiddleware();
const apiKeyMiddleware = createApiKeyMiddleware();
// Protected routes
router.get("/alerts/:userId", authMiddleware, validate({ params: UserAlertsParamsSchema }), (req, res) => getUserAlertsController.handle(req, res));
// Bot route for sending alerts (requires API key)
router.post("/alerts/send", apiKeyMiddleware, validate({ body: SendAlertSchema }), (req, res) => sendAlertController.handle(req, res));
export default router;
//# sourceMappingURL=alertsRoutes.js.map