/**
 * Logs Routes
 */
import { Router } from "express";
import { GetLogsController } from "../controller/GetLogsController.js";
import { CreateLogController } from "../controller/CreateLogController.js";
import { GetLogsService } from "../../application/services/GetLogsService.js";
import { CreateLogService } from "../../application/services/CreateLogService.js";
import { LogRepository } from "../../infra/repositories/LogRepository.js";
import { DomainRepository } from "../../../auth/infra/repositories/DomainRepository.js";
import { UserRepository } from "../../../auth/infra/repositories/UserRepository.js";
import { BotRepository } from "../../../bots/infra/repositories/BotRepository.js";
import { AlertRepository } from "../../../alerts/infra/repositories/AlertRepository.js";
import { SendAlertService } from "../../../alerts/application/services/SendAlertService.js";
import { createAuthMiddleware } from "../../../../shared/middlewares/authMiddleware.js";
import { createApiKeyMiddleware } from "../../../../shared/middlewares/apiKeyMiddleware.js";
import { validate } from "../../../../shared/middlewares/validationMiddleware.js";
import { GetLogsSchema, CreateLogSchema } from "../../infra/schemas/LogSchemas.js";
const router = Router();
// Initialize dependencies
const logRepository = new LogRepository();
const domainRepository = new DomainRepository();
const userRepository = new UserRepository();
const botRepository = new BotRepository();
const alertRepository = new AlertRepository();
const sendAlertService = new SendAlertService(alertRepository, userRepository);
const getLogsService = new GetLogsService(logRepository);
const createLogService = new CreateLogService(logRepository, domainRepository, userRepository, botRepository, sendAlertService);
const getLogsController = new GetLogsController(getLogsService);
const createLogController = new CreateLogController(createLogService);
// Middlewares
const authMiddleware = createAuthMiddleware();
const apiKeyMiddleware = createApiKeyMiddleware();
// Protected routes (require authentication)
router.post("/log", authMiddleware, validate({ body: GetLogsSchema }), (req, res) => getLogsController.handle(req, res));
// Bot endpoint for creating logs (requires API key).
// Error statuses automatically trigger alerts to the domain owners.
router.post("/log/create", apiKeyMiddleware, validate({ body: CreateLogSchema }), (req, res) => createLogController.handle(req, res));
export default router;
//# sourceMappingURL=logsRoutes.js.map