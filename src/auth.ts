// Direct import so Vercel file tracing bundles zod (better-auth needs it at runtime).
import "zod";
import { MongoClient } from "mongodb";
// better-auth is ESM-only, but this NestJS server compiles to CommonJS.
// A static import becomes require("better-auth"), which crashes on Node
// versions without require(esm) support (Vercel FUNCTION_INVOCATION_FAILED).
// Load it with a real dynamic import() instead.
const esmImport = new Function("specifier", "return import(specifier)") as (
  specifier: string,
) => Promise<any>;

export async function createAuthHandler() {
  const { betterAuth } = await esmImport("better-auth");
  const { toNodeHandler } = await esmImport("better-auth/node");
  // Persistent auth storage: MongoDB when MONGODB_URI is set in the
  // environment (entered by the owner in Vercel, never in code/chat).
  // Without it, fall back to in-memory so the site still boots; accounts
  // then reset on serverless recycle.
  let database: any;
  const uri = process.env.MONGODB_URI;
  if (uri) {
    const { mongodbAdapter } = await esmImport("better-auth/adapters/mongodb");
    const g = globalThis as any;
    if (!g.__qurbanihatMongo) {
      g.__qurbanihatMongo = new MongoClient(uri).connect();
    }
    const client: MongoClient = await g.__qurbanihatMongo;
    let dbName = process.env.MONGODB_DB || "";
    if (!dbName) {
      try { dbName = new URL(uri).pathname.replace(/^\//, ""); } catch { dbName = ""; }
    }
    const db = client.db(dbName || "qurbaniHat");
    // Pre-create Better Auth collections/indexes so first signup on a fresh
    // database does not fail during lazy index creation.
    for (const name of ["user", "session", "account", "verification"]) {
      await db.createCollection(name).catch(() => undefined);
    }
    await Promise.all([
      db.collection("user").createIndex({ email: 1 }, { unique: true }),
      db.collection("session").createIndex({ token: 1 }, { unique: true }),
      db.collection("session").createIndex({ userId: 1 }),
      db.collection("account").createIndex({ userId: 1 }),
      db.collection("verification").createIndex({ identifier: 1 }),
    ]).catch((e) => console.error("auth index setup", e?.message));
    database = mongodbAdapter(db, { client, transaction: false });
  } else {
    const { memoryAdapter } = await esmImport("better-auth/adapters/memory");
    database = memoryAdapter({ user: [], session: [], account: [], verification: [] });
  }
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
    database,
    secret: process.env.BETTER_AUTH_SECRET || "qurbanihat-dev-secret-change-in-production-32chars",
    baseURL,
    trustedOrigins,
    emailAndPassword: { enabled: true },
    // Manual (email/password) users have emailVerified=false because this
    // assignment has no email verification. Without this, signing in with
    // Google using the same email fails with error=account_not_linked:
    // Better Auth refuses implicit linking when the local email is
    // unverified. Google is a trusted provider (it verifies emails), so
    // allow linking it to the existing manual account; Better Auth then
    // marks the user emailVerified=true after linking.
    account: {
      accountLinking: {
        enabled: true,
        trustedProviders: ["google"],
        requireLocalEmailVerified: false,
      },
    },
    logger: { level: "error" },
    socialProviders: process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? {
      google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET },
    } : {},
  });
  return toNodeHandler(auth);
}
