import createRouter from "../utils/create.router.js";

import * as exchangeRequestController from "../controllers/exchangeRequest.controller.js";

import protect from "../middlewares/auth.middleware.js";

const exchangeRequestRouter = createRouter();

// Create request
exchangeRequestRouter
  .route("/")
  .post(protect, exchangeRequestController.createExchangeRequest);

// Get incoming and outgoing requests
exchangeRequestRouter
  .route("/")
  .get(protect, exchangeRequestController.getExchangeRequests);

// Accept request
exchangeRequestRouter
  .route("/:requestId/accept")
  .patch(protect, exchangeRequestController.acceptExchangeRequest);

// Reject request
exchangeRequestRouter
  .route("/:requestId/reject")
  .patch(protect, exchangeRequestController.rejectExchangeRequest);

// Cancel request
exchangeRequestRouter
  .route("/:requestId/cancel")
  .patch(protect, exchangeRequestController.cancelExchangeRequest);

export default exchangeRequestRouter;
