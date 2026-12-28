import createRouter from "../utils/create.router.js";
import authRouter from "./auth.router.js";
import categoryRouter from "./category.router.js";
import userRouter from "./user.router.js";
import adminRouter from "./admin.router.js";
import subCategoryRouter from "./sub.category.router.js";
import skillRouter from "./skill.router.js";
import exchangeRequestRouter from "./exchangeRequest.router.js";
import notificationRouter from "./notification.router.js";
import sessionRouter from "./session.router.js";
import messageRouter from "./message.router.js";

const router = createRouter();

router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/categories", categoryRouter);
router.use("/skills", skillRouter);
router.use("/admin", adminRouter);
router.use("/subcategories", subCategoryRouter);
router.use("/requests", exchangeRequestRouter);
router.use("/notifications", notificationRouter);
router.use("/sessions", sessionRouter);
router.use("/messages", messageRouter);

export default router;
