import { Router } from "express";
import type { WorkshopController } from "./WorkshopController.js";

export function createWorkshopRoutes(controller: WorkshopController) {
  const router = Router();
  router.post("/workshops", (req, res) => controller.create(req, res));
  router.get("/workshops", (req, res) => controller.list(req, res));
  router.get("/workshops/:id", (req, res) => controller.getById(req, res));
  return router;
}
