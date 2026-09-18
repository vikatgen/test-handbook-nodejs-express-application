import type { WorkshopRepositoryPort } from "./ports/WorkshopRepositoryPort.js";
import type { BookingCountPort } from "./ports/BookingCountPort.js";
import type { Workshop } from "../domain/Workshop.js";
import { NotFoundError } from "../../../shared/errors/NotFoundError.js";
import { requiredText, capacityInput, positiveId } from "../../../shared/validation.js";

export class WorkshopService {
  constructor(
    private readonly workshopRepository: WorkshopRepositoryPort,
    private readonly bookingCounter: BookingCountPort,
  ) {}

  async createWorkshop(title: string, capacity: number) {
    return this.workshopRepository.create({
      title: requiredText(title, "Title"), capacity: capacityInput(capacity),
    });
  }

  async getWorkshopById(id: number) {
    const workshop = await this.workshopRepository.findById(positiveId(id));
    if (!workshop) throw new NotFoundError("WORKSHOP_NOT_FOUND", "Workshop not found");
    return this.withAvailableSpots(workshop);
  }

  async listWorkshops() {
    const workshops = await this.workshopRepository.findAll();
    return Promise.all(workshops.map(workshop => this.withAvailableSpots(workshop)));
  }

  private async withAvailableSpots(workshop: Workshop) {
    const count = await this.bookingCounter.countBookings(workshop.id);
    return { ...workshop, availableSpots: workshop.capacity - count };
  }
}
