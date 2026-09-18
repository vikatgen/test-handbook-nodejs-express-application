import type { Request, Response } from "express";
import type { UserService } from "../application/UserService.js";
import { parsePositiveIntId } from "../../../shared/http/parseId.js";
import { objectBody } from "../../../shared/http/body.js";
import { requiredText, emailInput } from "../../../shared/validation.js";

export class UserController {
  constructor(private readonly service: UserService) {}
  async create(req: Request, res: Response) {
    const body = objectBody(req.body);
    const result = await this.service.createUser(requiredText(body.name, "Name"), emailInput(body.email));
    res.status(201).json(result);
  }
  async getById(req: Request, res: Response) {
    res.json(await this.service.getUserById(parsePositiveIntId(req.params.id)));
  }
  async list(req: Request, res: Response) {

    res.json(await this.service.listUsers());
  }
}
