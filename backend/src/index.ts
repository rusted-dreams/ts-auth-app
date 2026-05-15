import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import userRoute from "./routes/user.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

await connectDB();

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({ message: "server is up and running" });
});

app.use("/api/v1/users", userRoute);

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Cannot find ${_req.originalUrl} on this server`,
  });
});

// Must be the last middleware — catches everything forwarded via next(err)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

