import createRouter from "../utils/create.router.js";
import * as subCategoryController from "../controllers/sub.category.controller.js";
import protectAdmin from "../middlewares/admin.auth.middleware.js";

const subCategoryRouter = createRouter();

subCategoryRouter
  .route("/create/")
  .post(protectAdmin, subCategoryController.createSubCategory);

export default subCategoryRouter;
