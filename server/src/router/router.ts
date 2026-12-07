import createRouter from "../utils/create.router.js";
import authRouter from "./auth.router.js";
import categoryRouter from "./category.router.js";
import userRouter from "./user.router.js";
import adminRouter from "./admin.router.js";

const router = createRouter();

router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/categories", categoryRouter);
router.use("/admin", adminRouter);

export default router;
