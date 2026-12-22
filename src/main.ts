import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import express from "express";
import { AppModule } from "./app.module";
import { dynamicImport, getAuth } from "./auth";

export async function createApp() {
  const server = express();
  // better-auth is ESM-only: load its Node handler via dynamic import()
  // instead of a static import (which crashes CommonJS with ERR_REQUIRE_ESM).
  const auth = await getAuth();
  const { toNodeHandler } = await dynamicImport("better-auth/node");
  server.all("/api/auth/*splat", toNodeHandler(auth));
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
  app.enableCors({ origin: true, credentials: true });
  await app.init();
  return server;
}

if (require.main === module) {
  createApp().then((s) =>
    s.listen(process.env.PORT || 4000, () =>
      console.log("QurbaniHat server running"),
    ),
  );
}
