import createRouter from "../utils/create.router.js";

import * as userController from "../controllers/user.controller.js";

import protect from "../middlewares/auth.middleware.js";

const userRouter = createRouter();

// User profile
userRouter.route("/").get(protect, userController.getUser);

userRouter.route("/update").patch(protect, userController.updateProfile);

// My Skills
userRouter.route("/skills").get(protect, userController.getMySkills);

userRouter.route("/skills").post(protect, userController.addMySkill);

userRouter
  .route("/skills/:skillId")
  .delete(protect, userController.removeMySkill);

// Explore Students
userRouter.route("/students").get(protect, userController.getStudents);

// Student Profile
userRouter
  .route("/students/:studentId")
  .get(protect, userController.getStudentById);

export default userRouter;
