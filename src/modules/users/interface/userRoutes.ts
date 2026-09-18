import { Router } from "express";
import type { UserController } from "./UserController.js";

export function createUserRoutes(controller: UserController) {
  const router = Router();
  router.post("/users", (req, res) => controller.create(req, res));
  router.get("/users", (req, res) => controller.list(req, res));
  router.get("/users/:id", (req, res) => controller.getById(req, res));
  return router;
}
