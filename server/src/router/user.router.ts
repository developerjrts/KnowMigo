import createRouter from "../utils/create.router.js";
import * as authController from "../controllers/user.controller.js";
import protect from "../middlewares/auth.middleware.js";

const userRouter = createRouter();

userRouter.route("/").get(protect, authController.getUser);

export default userRouter;
