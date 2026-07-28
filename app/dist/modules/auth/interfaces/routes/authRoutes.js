/**
 * Auth/User Routes
 */
import { Router } from "express";
import { UserController } from "../controller/UserController.js";
import { DomainController } from "../controller/DomainController.js";
import { CreateUserService } from "../../application/services/CreateUserService.js";
import { GetUserService } from "../../application/services/GetUserService.js";
import { GetAllUsersService } from "../../application/services/GetAllUsersService.js";
import { UpdateUserService } from "../../application/services/UpdateUserService.js";
import { DeleteUserService } from "../../application/services/DeleteUserService.js";
import { LoginService } from "../../application/services/LoginService.js";
import { AuthenticationService } from "../../application/services/AuthenticationService.js";
import { AddDomainService } from "../../application/services/AddDomainService.js";
import { GetDomainsService } from "../../application/services/GetDomainsService.js";
import { GetUserDomainsService } from "../../application/services/GetUserDomainsService.js";
import { GetActiveDomainsService } from "../../application/services/GetActiveDomainsService.js";
import { UserRepository } from "../../infra/repositories/UserRepository.js";
import { DomainRepository } from "../../infra/repositories/DomainRepository.js";
import { EmailService } from "../../../../shared/services/EmailService.js";
import { createAuthMiddleware } from "../../../../shared/middlewares/authMiddleware.js";
import { createApiKeyMiddleware } from "../../../../shared/middlewares/apiKeyMiddleware.js";
import { validate } from "../../../../shared/middlewares/validationMiddleware.js";
import { UserSchema, LoginSchema, UpdateUserSchema, EmailParamSchema } from "../../infra/schemas/UserSchema.js";
import { AddDomainSchema } from "../../infra/schemas/DomainSchema.js";
const router = Router();
// Initialize dependencies
const userRepository = new UserRepository();
const domainRepository = new DomainRepository();
const authenticationService = new AuthenticationService(userRepository);
const createUserService = new CreateUserService(userRepository, new EmailService());
const getUserService = new GetUserService(userRepository);
const getAllUsersService = new GetAllUsersService(userRepository);
const updateUserService = new UpdateUserService(userRepository);
const deleteUserService = new DeleteUserService(userRepository);
const loginService = new LoginService(authenticationService);
const addDomainService = new AddDomainService(userRepository, domainRepository);
const getDomainsService = new GetDomainsService(domainRepository);
const getUserDomainsService = new GetUserDomainsService(userRepository);
const getActiveDomainsService = new GetActiveDomainsService(domainRepository);
const userController = new UserController(createUserService, getUserService, getAllUsersService, updateUserService, deleteUserService, loginService);
const domainController = new DomainController(getDomainsService, getUserDomainsService, addDomainService, getActiveDomainsService);
// Middlewares
const authMiddleware = createAuthMiddleware();
const apiKeyMiddleware = createApiKeyMiddleware();
// Public routes
router.post("/login", validate({ body: LoginSchema }), (req, res) => userController.login(req, res));
router.post("/user", validate({ body: UserSchema }), (req, res) => userController.createUser(req, res));
// Protected routes
router.get("/user/all", authMiddleware, (req, res) => userController.getAllUsers(req, res));
router.get("/user/:email", validate({ params: EmailParamSchema }), authMiddleware, (req, res) => userController.getUser(req, res));
router.put("/user", validate({ body: UpdateUserSchema }), authMiddleware, (req, res) => userController.updateUser(req, res));
router.delete("/user/:email", validate({ params: EmailParamSchema }), authMiddleware, (req, res) => userController.deleteUser(req, res));
// Domain routes
router.get("/domain", authMiddleware, (req, res) => domainController.getDomains(req, res));
router.get("/domains", authMiddleware, (req, res) => domainController.getUserDomains(req, res));
router.post("/domain", authMiddleware, validate({ body: AddDomainSchema }), (req, res) => domainController.addDomain(req, res));
// Bot route: active domains to probe (requires API key)
router.get("/bot/domains", apiKeyMiddleware, (req, res) => domainController.getActiveDomains(req, res));
export default router;
//# sourceMappingURL=authRoutes.js.map