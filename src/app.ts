import express, { Application, Request, Response } from "express";
import carRoutes from "./routes/cars";
import authRoutes from "./routes/auth";
import { authenticateKey } from "./middleware/auth.middleware";
import { loggingMiddleware } from "./middleware/logging.middleware";
import { errorHandler } from "./middleware/error.middleware";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";

const app: Application = express();

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(cors({
    origin: env.frontendUri,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Special code to add a delay - remove later
app.use((_req, _res, next) => setTimeout(next, 2000));

app.use(
    "/api/v1/cars",
    loggingMiddleware,
    authenticateKey,
    carRoutes
);

app.use("/api/v1/auth", authRoutes);

app.get("/ping", async (_req: Request, res: Response) => {
    res.json({
        message: "hello from Dan"
    });
});

app.get("/bananas", async (_req: Request, res: Response) => {
    res.json({
        message: "this is bananas"
    });
});

app.use(errorHandler);

export { app };