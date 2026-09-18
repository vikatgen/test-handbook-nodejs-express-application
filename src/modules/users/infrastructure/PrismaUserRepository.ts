import { Prisma, type PrismaClient } from "@prisma/client";
import type { User } from "../domain/User.js";
import type { UserRepositoryPort } from "../application/ports/UserRepositoryPort.js";
import { ConflictError } from "../../../shared/errors/ConflictError.js";

export class PrismaUserRepository implements UserRepositoryPort {
  constructor(private readonly prisma: PrismaClient | Prisma.TransactionClient) {}
  async create(data: Omit<User, "id">): Promise<User> {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      // The preflight lookup alone cannot protect simultaneous signups.
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ConflictError("EMAIL_ALREADY_EXISTS", "Email is already in use");
      }
      throw error;
    }
  }
  async findById(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }
  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany({ orderBy: { id: "asc" } });
  }
  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({ where: { email: { equals: email.toLowerCase(), mode: "insensitive" } } });
  }
}
