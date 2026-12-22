import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";
const db: Record<string, any[]> = { user: [], session: [], account: [], verification: [] };
export const auth = betterAuth({
  database: memoryAdapter(db),
  secret: process.env.BETTER_AUTH_SECRET || "qurbanihat-dev-secret-change-in-production-32chars",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:4000",
  trustedOrigins: (process.env.CLIENT_URL || "http://localhost:3000").split(","),
  emailAndPassword: { enabled: true },
  socialProviders: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? {
    google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
  } : {},
});
