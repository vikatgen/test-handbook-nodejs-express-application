import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import { container } from "./composition/container.js";
import { healthRoutes } from "./shared/http/healthRoutes.js";
import { errorHandler } from "./shared/http/errorHandler.js";
import { createUserRoutes } from "./modules/users/interface/userRoutes.js";
import { createWorkshopRoutes } from "./modules/workshops/interface/workshopRoutes.js";
import { createBookingRoutes } from "./modules/bookings/interface/bookingRoutes.js";

export const app = express();
app.use(cors());
app.use(express.json());
const swaggerDocument = YAML.load(fileURLToPath(new URL("../docs/openapi.yaml", import.meta.url)));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(healthRoutes);
app.use(createUserRoutes(container.userController));
app.use(createWorkshopRoutes(container.workshopController));
app.use(createBookingRoutes(container.bookingController));
app.use((_req, res) => {
  res.status(404).json({ error: { code: "ROUTE_NOT_FOUND", message: "Route not found" } });
});
app.use(errorHandler);
