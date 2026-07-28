import "./configs/config.js";
import express from "express";
import cors from "cors";
import logsRoutes from "./modules/logs/interfaces/routes/logsRoutes.js";
import authRoutes from "./modules/auth/interfaces/routes/authRoutes.js";
import alertsRoutes from "./modules/alerts/interfaces/routes/alertsRoutes.js";
import botRoutes from "./modules/bots/interfaces/routes/botRoutes.js";
import analyticsRoutes from "./modules/analytics/interfaces/routes/analyticsRoutes.js";
import { errorHandler } from "./shared/middlewares/errorMiddleware.js";
import { ok, notFound } from "./shared/utils/httpHelpers.js";
import { AlertCheckerService } from "./modules/alerts/application/services/AlertCheckerService.js";
import { SendAlertService } from "./modules/alerts/application/services/SendAlertService.js";
import { AlertRepository } from "./modules/alerts/infra/repositories/AlertRepository.js";
import { DomainRepository } from "./modules/auth/infra/repositories/DomainRepository.js";
import { UserRepository } from "./modules/auth/infra/repositories/UserRepository.js";
import { BotRepository } from "./modules/bots/infra/repositories/BotRepository.js";
import { LogRepository } from "./modules/logs/infra/repositories/LogRepository.js";
import { AnalyticsService } from "./modules/analytics/application/services/AnalyticsService.js";
import { AnalyticsRepository } from "./modules/analytics/infra/repositories/AnalyticsRepository.js";
const app = express();
app.disable("x-powered-by");
app.use(express.json());
const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({
    origin: corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Api-Key',
        'DNT',
        'User-Agent',
        'X-Requested-With',
        'If-Modified-Since',
        'Cache-Control',
        'Range',
    ],
}));
app.use(express.urlencoded({ extended: true }));
// Health check endpoint
app.get("/health", (_req, res) => {
    ok(res, {
        status: "ok",
        message: "NetAnalyst API is running",
        timestamp: new Date().toISOString()
    });
});
// Module routes
app.use("/", logsRoutes);
app.use("/", authRoutes);
app.use("/", alertsRoutes);
app.use("/", botRoutes);
app.use("/", analyticsRoutes);
// Periodic alert checks (latency, regional degradation, bot health)
const alertRepository = new AlertRepository();
const userRepository = new UserRepository();
const sendAlertService = new SendAlertService(alertRepository, userRepository);
const alertCheckerService = new AlertCheckerService(sendAlertService, new DomainRepository(), userRepository, new BotRepository(), new LogRepository(), new AnalyticsService(new AnalyticsRepository()));
const ALERT_CHECK_INTERVAL_MS = 60_000;
const alertInterval = setInterval(() => {
    alertCheckerService.runAllChecks().catch((error) => {
        console.error("Alert checker failed:", error);
    });
}, ALERT_CHECK_INTERVAL_MS);
// Graceful shutdown: stop scheduled checks
process.on("SIGTERM", () => clearInterval(alertInterval));
process.on("SIGINT", () => clearInterval(alertInterval));
// 404 handler
app.use((req, res) => {
    notFound(res, `Cannot ${req.method} ${req.path}`);
});
// Central error handler (must be last)
app.use(errorHandler);
const port = Number(process.env.PORT) || 5000;
app.listen(port, () => {
    console.log(`✓ NetAnalyst API running on port ${port}`);
    console.log(`✓ Health check: GET http://localhost:${port}/health`);
});
//# sourceMappingURL=app.js.map