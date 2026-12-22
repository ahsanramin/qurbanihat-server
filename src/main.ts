import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import express from "express";
import { toNodeHandler } from "better-auth/node";
import { AppModule } from "./app.module";
import { auth } from "./auth";
export async function createApp() {
  const server = express();
  server.all("/api/auth/*splat", toNodeHandler(auth));
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
  app.enableCors({ origin: true, credentials: true });
  await app.init();
  return server;
}
if (require.main === module) {
  createApp().then(s => s.listen(process.env.PORT || 4000, () => console.log("QurbaniHat server running")));
}
