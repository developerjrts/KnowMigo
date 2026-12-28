import createRouter from "../utils/create.router.js";
import protect from "../middlewares/auth.middleware.js";

import * as sessionController from "../controllers/session.controller.js";

const sessionRouter = createRouter();

sessionRouter
  .route("/")
  .get(protect, sessionController.getSessions)
  .post(protect, sessionController.createSession);

sessionRouter
  .route("/:sessionId")
  .patch(protect, sessionController.updateSession);

export default sessionRouter;
