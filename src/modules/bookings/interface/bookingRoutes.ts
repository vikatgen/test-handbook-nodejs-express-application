import { Router } from "express";
import type { BookingController } from "./BookingController.js";

export function createBookingRoutes(controller: BookingController) {
  const router = Router();
  router.post("/bookings", (req, res) => controller.create(req, res));
  router.get("/bookings", (req, res) => controller.list(req, res));
  router.get("/bookings/:id", (req, res) => controller.getById(req, res));
  return router;
}
