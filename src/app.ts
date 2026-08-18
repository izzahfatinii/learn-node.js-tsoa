import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { logger } from "./config/logger";
import { errorHandler } from "./middlewares/errorHandler";
import swaggerUi from "swagger-ui-express";
import { RegisterRoutes } from "./routes/routes"; // Import the TSOA generated routes

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Logging
logger(app);

// Body parsing
app.use(express.json());

// Routes
RegisterRoutes(app); // This will register all routes, including v1 and v2 - can split in the future

// Swagger UI setup
app.use("/docs", swaggerUi.serve, swaggerUi.setup(require("../public/swagger.json")));

// Error Handling Middlewares
app.use(errorHandler);

export { app };
