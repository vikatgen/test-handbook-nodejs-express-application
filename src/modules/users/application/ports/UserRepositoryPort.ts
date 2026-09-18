import type { User } from "../../domain/User.js";

export interface UserRepositoryPort {
  create(data: Omit<User, "id">): Promise<User>;
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  findByEmail(email: string): Promise<User | null>;
}
