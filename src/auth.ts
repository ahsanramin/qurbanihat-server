const db: Record<string, any[]> = { user: [], session: [], account: [], verification: [] };

// better-auth is ESM-only; this Nest app compiles to CommonJS, so it must
// be loaded with a real dynamic import() (ERR_REQUIRE_ESM otherwise).
// new Function prevents TypeScript from transpiling import() to require().
const dynamicImport = new Function("specifier", "return import(specifier)") as (
  specifier: string,
) => Promise<any>;

let authPromise: Promise<any> | undefined;

export function getAuth(): Promise<any> {
  if (!authPromise) {
    authPromise = (async () => {
      const { betterAuth } = await dynamicImport("better-auth");
      const { memoryAdapter } = await dynamicImport("better-auth/adapters/memory");
      return betterAuth({
        database: memoryAdapter(db),
        secret:
          process.env.BETTER_AUTH_SECRET ||
          "qurbanihat-dev-secret-change-in-production-32chars",
        baseURL: process.env.BETTER_AUTH_URL || "http://localhost:4000",
        trustedOrigins: (process.env.CLIENT_URL || "http://localhost:3000").split(","),
        emailAndPassword: { enabled: true },
        socialProviders:
          process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
            ? {
                google: {
                  clientId: process.env.GOOGLE_CLIENT_ID,
                  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                },
              }
            : {},
      });
    })();
  }
  return authPromise;
}

export { dynamicImport };

// Vercel file-tracing hint (never executed): the dynamic import() above is
// invisible to @vercel/nft, so without these requires better-auth is left
// out of the function bundle (Cannot find package 'better-auth').
if (process.env.__VERCEL_TRACE_BETTER_AUTH__) {
  require("better-auth");
  require("better-auth/adapters/memory");
  require("better-auth/node");
}
