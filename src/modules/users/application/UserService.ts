import type { UserRepositoryPort } from "./ports/UserRepositoryPort.js";
import { NotFoundError } from "../../../shared/errors/NotFoundError.js";
import { ConflictError } from "../../../shared/errors/ConflictError.js";
import { requiredText, emailInput, positiveId } from "../../../shared/validation.js";

export class UserService {
  constructor(private readonly userRepository: UserRepositoryPort) {}

  async createUser(name: string, email: string) {
    name = requiredText(name, "Name");
    email = emailInput(email);
    if (await this.userRepository.findByEmail(email)) {
      throw new ConflictError("EMAIL_ALREADY_EXISTS", "Email is already in use");
    }
    return this.userRepository.create({ name, email });
  }

  async getUserById(id: number) {
    const user = await this.userRepository.findById(positiveId(id));
    if (!user) throw new NotFoundError("USER_NOT_FOUND", "User not found");
    return user;
  }

  async listUsers() { return this.userRepository.findAll(); }
}
