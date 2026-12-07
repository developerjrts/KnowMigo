import createRouter from "../utils/create.router.js";
import * as categoryController from "../controllers/category.controller.js";
import protectAdmin from "../middlewares/admin.auth.middleware.js";

const categoryRouter = createRouter();

categoryRouter
  .route("/create")
  .post(protectAdmin, categoryController.createCategory);
categoryRouter.route("/").get(protectAdmin, categoryController.getCategories);

export default categoryRouter;
