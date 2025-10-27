import express, { Express } from "express";
import { createClient } from "redis";
import cookieParser from "cookie-parser";
import cors from "cors";

const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
    console.log("No Redis URL found.");
    process.exit(1);
}

export const redisClient = createClient({
    url: redisUrl,
});

redisClient.connect()
    .then(() => console.log("Connected to Redis Client"))
    .catch((err) => console.error("ERROR: Could not connect to redis client.\n" + err));

const app: Express = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json({ limit: "64kb" }));
app.use(cookieParser());
app.use(express.urlencoded({
    extended: true,
    limit: "64kb"
}));

import userRouter from "./routes/user.routes";
import { errorMiddleware } from "./middleware/errorMiddleware";

app.use("/api/v1", userRouter);

app.use(errorMiddleware);

export { app };