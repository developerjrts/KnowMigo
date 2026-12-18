import createRouter from "../utils/create.router.js";

import * as skillController from "../controllers/skill.controller.js";

import protectAdmin from "../middlewares/admin.auth.middleware.js";
import protect from "../middlewares/auth.middleware.js";

const skillRouter = createRouter();

// Student-facing Explore Skills APIs
skillRouter
  .route("/categories")
  .get(protect, skillController.getSkillCategories);

skillRouter.route("/approved").get(protect, skillController.getApprovedSkills);

skillRouter.route("/:id").get(protect, skillController.getSkillById);

// Admin API
skillRouter.route("/new").post(protectAdmin, skillController.createSkill);

export default skillRouter;
