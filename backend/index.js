import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
dotenv.config();
import cors from "cors";
import cookieParser from "cookie-parser";
import authrouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import postRouter from "./routes/post.routes.js";
import loopRouter from "./routes/loop.routes.js";
import storyRouter from "./routes/story.routes.js";
import messageRouter from "./routes/message.routes.js";
import { app, server } from "./socket.js";

const port = process.env.PORT || 5000;
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.set("trust proxy", 1);

app.use(cors(
  {
  origin: clientUrl,
  credentials: true
  }
));     

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authrouter);
app.use("/api/user", userRouter);
app.use("/api/post", postRouter);
app.use("/api/loop", loopRouter);
app.use("/api/story", storyRouter);
app.use("/api/message" , messageRouter);

server.listen(port, () => {
  connectDb();
  console.log(`Server started`);
})

