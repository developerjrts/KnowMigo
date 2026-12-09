import createRouter from "../utils/create.router.js";
import * as subCategoryController from "../controllers/sub.category.controller.js";

const subCategoryRouter = createRouter();

subCategoryRouter
  .route("/create/")
  .post(subCategoryController.createSubCategory);

export default subCategoryRouter;
