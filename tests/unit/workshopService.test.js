const WorkshopService = require("../../src/services/workshopService");

describe("WorkshopService", () => {
  let mockWorkshopRepo;
  let workshopService;

  beforeEach(() => {
    mockWorkshopRepo = {
      create: jest.fn(),
      findById: jest.fn(),
    };

    workshopService = new WorkshopService(mockWorkshopRepo);
  });

  test("loob workshop'i edukalt", async () => {
    mockWorkshopRepo.create.mockResolvedValue({
      id: 1,
      title: "Node.js Testing",
      capacity: 10,
    });

    const result = await workshopService.createWorkshop(
      "Node.js Testing",
      10
    );

    expect(result).toEqual({
      id: 1,
      title: "Node.js Testing",
      capacity: 10,
    });
    expect(mockWorkshopRepo.create).toHaveBeenCalledWith({
      title: "Node.js Testing",
      capacity: 10,
    });
  });

  test("viskab vea kui title puudub", async () => {
    await expect(
      workshopService.createWorkshop(null, 10)
    ).rejects.toThrow("Title and capacity are required");
  });

  test("viskab vea kui capacity puudub", async () => {
    await expect(
      workshopService.createWorkshop("Testing", undefined)
    ).rejects.toThrow("Title and capacity are required");
  });
});
