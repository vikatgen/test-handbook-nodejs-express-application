import type { Request, Response } from "express";
import type { BookingService } from "../application/BookingService.js";
import { parsePositiveIntId } from "../../../shared/http/parseId.js";
import { objectBody } from "../../../shared/http/body.js";
import { positiveId } from "../../../shared/validation.js";

export class BookingController {
  constructor(private readonly service: BookingService) {}
  async create(req: Request, res: Response) {
    const body = objectBody(req.body);
    const result = await this.service.createBooking(positiveId(body.userId), positiveId(body.workshopId));
    res.status(201).json(result);
  }
  async getById(req: Request, res: Response) {
    res.json(await this.service.getBookingById(parsePositiveIntId(req.params.id)));
  }
  async list(req: Request, res: Response) {
    const filter = {
      userId: req.query.userId === undefined ? undefined : parsePositiveIntId(req.query.userId),
      workshopId: req.query.workshopId === undefined ? undefined : parsePositiveIntId(req.query.workshopId),
    };
    res.json(await this.service.listBookings(filter));
  }
}
