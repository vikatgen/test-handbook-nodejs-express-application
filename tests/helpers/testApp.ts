import { app } from "../../src/app.js";
import { createTestServer } from "./testServer.js";

export const testApp = createTestServer(app);
