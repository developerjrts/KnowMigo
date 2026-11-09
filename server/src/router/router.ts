import createRouter from "../utils/create.router.js";
import authRouter from "./auth.router.js";
import userRouter from "./user.router.js";

const router = createRouter();

router.use("/auth", authRouter);
router.use("/user", userRouter);

export default router;
