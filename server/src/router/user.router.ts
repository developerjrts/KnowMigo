import createRouter from "../utils/create.router.js";
import * as userController from "../controllers/user.controller.js";
import protect from "../middlewares/auth.middleware.js";

const userRouter = createRouter();

userRouter.route("/").get(protect, userController.getUser);
userRouter.route("/update").patch(protect, userController.updateProfile);

export default userRouter;
