import createRouter from "../utils/create.router.js";
import protect from "../middlewares/auth.middleware.js";

import * as notificationController from "../controllers/notification.controller.js";

const notificationRouter = createRouter();

notificationRouter
  .route("/")
  .get(protect, notificationController.getNotifications);

notificationRouter
  .route("/read-all")
  .patch(protect, notificationController.markAllNotificationsAsRead);

notificationRouter
  .route("/:notificationId/read")
  .patch(protect, notificationController.markNotificationAsRead);

export default notificationRouter;
