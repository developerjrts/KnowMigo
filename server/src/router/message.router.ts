import createRouter from "../utils/create.router.js";
import protect from "../middlewares/auth.middleware.js";

import * as messageController from "../controllers/message.controller.js";

const messageRouter = createRouter();

messageRouter.get(
  "/conversations",
  protect,
  messageController.getConversations,
);

messageRouter.get(
  "/:exchangeRequestId",
  protect,
  messageController.getMessages,
);

messageRouter.post(
  "/:exchangeRequestId",
  protect,
  messageController.sendMessage,
);

export default messageRouter;
