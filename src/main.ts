import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import express from "express";
import { AppModule } from "./app.module";
import { createAuthHandler } from "./auth";
export async function createApp() {
  const server = express();
  server.all("/api/auth/*splat", await createAuthHandler());
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
  app.enableCors({ origin: true, credentials: true });
  await app.init();
  return server;
}
if (require.main === module) {
  createApp().then(s => s.listen(process.env.PORT || 4000, () => console.log("QurbaniHat server running")));
}
