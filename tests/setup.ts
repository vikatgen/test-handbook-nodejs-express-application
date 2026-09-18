import { config } from "dotenv";

// Never inherit a development DATABASE_URL when running tests.
config({ path: ".env.test", override: true, quiet: true });
process.env.NODE_ENV = "test";
