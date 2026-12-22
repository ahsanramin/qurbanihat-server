// Direct import so Vercel file tracing bundles zod (better-auth needs it at runtime).
import "zod";
// better-auth is ESM-only, but this NestJS server compiles to CommonJS.
// A static import becomes require("better-auth"), which crashes on Node
// versions without require(esm) support (Vercel FUNCTION_INVOCATION_FAILED).
// Load it with a real dynamic import() instead.
const esmImport = new Function("specifier", "return import(specifier)") as (
  specifier: string,
) => Promise<any>;

export async function createAuthHandler() {
  const { betterAuth } = await esmImport("better-auth");
  const { memoryAdapter } = await esmImport("better-auth/adapters/memory");
  const { toNodeHandler } = await esmImport("better-auth/node");
  const db: Record<string, any[]> = { user: [], session: [], account: [], verification: [] };
  const auth = betterAuth({
    database: memoryAdapter(db),
    secret: process.env.BETTER_AUTH_SECRET || "qurbanihat-dev-secret-change-in-production-32chars",
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:4000",
    trustedOrigins: (process.env.CLIENT_URL || "http://localhost:3000").split(","),
    emailAndPassword: { enabled: true },
    socialProviders: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? {
      google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
    } : {},
  });
  return toNodeHandler(auth);
}
