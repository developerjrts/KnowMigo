import "dotenv/config";
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import connectDB from "./configs/db.js";
import cors from "cors";
import router from "./router/router.js";
import cookieParser from "cookie-parser";

const app: Application = express();
const port: Number = Number(process.env.PORT);

export const isProduction = process.env.NODE_ENV === "production";

if (isProduction) {
  app.set("trust proxy", 1);
}

app.use(cookieParser());

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://knowmigo.vercel.app",
      "https://knowmigo.amdevjrts.com",
      "https://knowmigo.amdevjrts.com/",
      "https://adminknowmigo.vercel.app",
      "https://admin.knowmigo.amdevjrts.com",
      "https://admin.knowmigo.amdevjrts.com/",
    ],
    credentials: true,
  }),
);
app.use(express.json());
app.use("/api", router);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: "Page not found",
    status: false,
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

startServer();
