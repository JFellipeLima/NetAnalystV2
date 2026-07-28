/**
 * Bot Management Routes (client-facing)
 */
import { Router } from "express";
import { BotController } from "../controller/BotController.js";
import { CreateBotService } from "../../application/services/CreateBotService.js";
import { GetBotsService } from "../../application/services/GetBotsService.js";
import { GetBotHealthService } from "../../application/services/GetBotHealthService.js";
import { BotRepository } from "../../infra/repositories/BotRepository.js";
import { createAuthMiddleware } from "../../../../shared/middlewares/authMiddleware.js";
import { validate } from "../../../../shared/middlewares/validationMiddleware.js";
import { CreateBotSchema } from "../../infra/schemas/BotSchema.js";
const router = Router();
// Initialize dependencies
const botRepository = new BotRepository();
const createBotService = new CreateBotService(botRepository);
const getBotsService = new GetBotsService(botRepository);
const getBotHealthService = new GetBotHealthService(botRepository);
const botController = new BotController(createBotService, getBotsService, getBotHealthService);
// Middlewares
const authMiddleware = createAuthMiddleware();
// Protected routes (client manually manages bots)
router.post("/bot", authMiddleware, validate({ body: CreateBotSchema }), (req, res) => botController.create(req, res));
router.get("/bot", authMiddleware, (req, res) => botController.list(req, res));
router.get("/bot/health", authMiddleware, (req, res) => botController.health(req, res));
export default router;
//# sourceMappingURL=botRoutes.js.map