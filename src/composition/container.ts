import { prisma } from "../shared/prisma/client.js";
import { UserService } from "../modules/users/application/UserService.js";
import { PrismaUserRepository } from "../modules/users/infrastructure/PrismaUserRepository.js";
import { UserController } from "../modules/users/interface/UserController.js";
import { WorkshopService } from "../modules/workshops/application/WorkshopService.js";
import { PrismaWorkshopRepository } from "../modules/workshops/infrastructure/PrismaWorkshopRepository.js";
import { WorkshopController } from "../modules/workshops/interface/WorkshopController.js";
import { BookingService } from "../modules/bookings/application/BookingService.js";
import { PrismaBookingRepository } from "../modules/bookings/infrastructure/PrismaBookingRepository.js";
import { BookingController } from "../modules/bookings/interface/BookingController.js";
import { PrismaTransactionPort } from "../modules/bookings/infrastructure/PrismaTransactionPort.js";

const userRepository = new PrismaUserRepository(prisma);
const bookingRepository = new PrismaBookingRepository(prisma);
const workshopRepository = new PrismaWorkshopRepository(prisma);
const transactionPort = new PrismaTransactionPort(prisma, tx => new PrismaBookingRepository(tx));
const userService = new UserService(userRepository);
const workshopService = new WorkshopService(workshopRepository, bookingRepository);
const bookingService = new BookingService(bookingRepository, workshopRepository, userRepository, transactionPort);

export const container = {
  userController: new UserController(userService),
  workshopController: new WorkshopController(workshopService),
  bookingController: new BookingController(bookingService),
};
