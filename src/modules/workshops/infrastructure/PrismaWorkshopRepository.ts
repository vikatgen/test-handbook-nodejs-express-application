import { Prisma, type PrismaClient } from "@prisma/client";
import type { Workshop } from "../domain/Workshop.js";
import type { WorkshopRepositoryPort } from "../application/ports/WorkshopRepositoryPort.js";

export class PrismaWorkshopRepository implements WorkshopRepositoryPort {
  constructor(private readonly prisma: PrismaClient | Prisma.TransactionClient) {}
  async create(data: Omit<Workshop, "id">): Promise<Workshop> {
    return this.prisma.workshop.create({ data });
  }
  async findById(id: number): Promise<Workshop | null> {
    return this.prisma.workshop.findUnique({ where: { id } });
  }
  async findAll(): Promise<Workshop[]> {
    return this.prisma.workshop.findMany({ orderBy: { id: "asc" } });
  }
}
