import createRouter from "../utils/create.router.js";
import * as skillController from "../controllers/skill.controller.js";
import protectAdmin from "../middlewares/admin.auth.middleware.js";

const skillRouter = createRouter();

skillRouter.route("/new").post(protectAdmin, skillController.createSkill);

export default skillRouter;
