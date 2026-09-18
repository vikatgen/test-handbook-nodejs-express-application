import type { Workshop } from "../../domain/Workshop.js";

export interface WorkshopRepositoryPort {
  create(data: Omit<Workshop, "id">): Promise<Workshop>;
  findById(id: number): Promise<Workshop | null>;
  findAll(): Promise<Workshop[]>;
}
