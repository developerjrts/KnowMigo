import createRouter from "../utils/create.router.js";
import * as adminController from "../controllers/admin.controller.js";
import protectAdmin from "../middlewares/admin.auth.middleware.js";

const adminRouter = createRouter();

adminRouter.route("/").get(protectAdmin, adminController.getAdmin);

export default adminRouter;
