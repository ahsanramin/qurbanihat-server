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
  // Auth is reached through the client origin (Next.js rewrites /api/auth/* to
  // this server), so Better Auth's public base URL MUST be the client origin.
  // If baseURL is the server origin, Google redirects the OAuth callback to
  // the server domain, where the state cookie (set on the client domain by
  // the proxied sign-in request) is absent -> error=state_mismatch, and the
  // user lands on the server landing page instead of the client home page.
  // CLIENT_URL is therefore the source of truth; BETTER_AUTH_URL should be
  // set to the same client origin in production.
  const clientOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
    .split(",").map((o) => o.trim()).filter(Boolean);
  const baseURL = clientOrigins[0] || process.env.BETTER_AUTH_URL || "http://localhost:3000";
  const trustedOrigins = Array.from(new Set([
    ...clientOrigins,
    ...(process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : []),
  ]));
  const auth = betterAuth({
    database: memoryAdapter(db),
    secret: process.env.BETTER_AUTH_SECRET || "qurbanihat-dev-secret-change-in-production-32chars",
    baseURL,
    trustedOrigins,
    emailAndPassword: { enabled: true },
    socialProviders: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? {
      google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
    } : {},
  });
  return toNodeHandler(auth);
}
