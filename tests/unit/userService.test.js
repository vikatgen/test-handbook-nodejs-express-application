const UserService = require("../../src/services/userService");

describe("UserService", () => {
  let mockUserRepo;
  let userService;

  beforeEach(() => {
    mockUserRepo = {
      create: jest.fn(),
      findByEmail: jest.fn(),
    };

    userService = new UserService(mockUserRepo);
  });

  test("loob kasutaja edukalt", async () => {
    mockUserRepo.create.mockResolvedValue({
      id: 1,
      name: "Ada",
      email: "ada@test.com",
    });

    const result = await userService.createUser("Ada", "ada@test.com");

    expect(result).toEqual({ id: 1, name: "Ada", email: "ada@test.com" });
    expect(mockUserRepo.create).toHaveBeenCalledWith({
      name: "Ada",
      email: "ada@test.com",
    });
  });

  test("viskab vea kui nimi puudub", async () => {
    await expect(
      userService.createUser(null, "ada@test.com")
    ).rejects.toThrow("Name and email are required");
  });

  test("viskab vea kui email puudub", async () => {
    await expect(userService.createUser("Ada", null)).rejects.toThrow(
      "Name and email are required"
    );
  });
});
