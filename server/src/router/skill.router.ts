import createRouter from "../utils/create.router.js";
import * as skillController from "../controllers/skill.controller.js";
import protectAdmin from "../middlewares/admin.auth.middleware.js";
import protect from "../middlewares/auth.middleware.js";

const skillRouter = createRouter();

skillRouter.route("/new").post(protectAdmin, skillController.createSkill);

skillRouter.route("/approved").get(protect, skillController.getApprovedSkills);

export default skillRouter;
