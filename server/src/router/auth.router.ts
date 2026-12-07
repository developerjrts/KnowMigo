import createRouter from "../utils/create.router.js";
import * as authController from "../controllers/auth.controller.js";
import * as adminAuthController from "../controllers/admin.auth.controller.js";

const authRouter = createRouter();

authRouter.route("/register").post(authController.signUp);
authRouter.route("/login").post(authController.signIn);
authRouter.route("/admin/login").post(adminAuthController.login);
authRouter.route("/verify").post(authController.verifyEmail);

export default authRouter;
