import { createServer, type RequestListener } from "node:http";
import { beforeAll, afterAll } from "vitest";

// Supertest sends to IPv4. Binding explicitly avoids a dual-stack ephemeral
// port colliding with a separate IPv4 listener on macOS. One server per file.
export function createTestServer(app: RequestListener) {
  const server = createServer(app);
  beforeAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => {
        server.off("error", reject);
        resolve();
      });
    });
  });
  afterAll(async () => {
    if (server.listening) {
      await new Promise<void>((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
      });
    }
  });
  return server;
}
