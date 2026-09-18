import type { Request, Response } from "express";
import type { WorkshopService } from "../application/WorkshopService.js";
import { parsePositiveIntId } from "../../../shared/http/parseId.js";
import { objectBody } from "../../../shared/http/body.js";
import { requiredText, capacityInput } from "../../../shared/validation.js";

export class WorkshopController {
  constructor(private readonly service: WorkshopService) {}
  async create(req: Request, res: Response) {
    const body = objectBody(req.body);
    const result = await this.service.createWorkshop(requiredText(body.title, "Title"), capacityInput(body.capacity));
    res.status(201).json(result);
  }
  async getById(req: Request, res: Response) {
    res.json(await this.service.getWorkshopById(parsePositiveIntId(req.params.id)));
  }
  async list(req: Request, res: Response) {

    res.json(await this.service.listWorkshops());
  }
}
