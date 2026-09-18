import "dotenv/config";
import { app } from "./app.js";
import { prisma } from "./shared/prisma/client.js";

const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  console.log(`Swagger docs: http://localhost:${port}/docs`);
});
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close(() => { void prisma.$disconnect(); });
  });
}
