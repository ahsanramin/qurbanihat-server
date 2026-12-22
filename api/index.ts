let appPromise: Promise<any> | null = null;

export default async function handler(req: any, res: any) {
  try {
    if (!appPromise) {
      appPromise = (async () => {
        const { createApp } = await import("../src/main");
        return createApp();
      })();
    }
    const app = await appPromise;
    return app(req, res);
  } catch (error: any) {
    appPromise = null;
    console.error("QurbaniHat server failed to start:", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ status: "error", message: String(error?.message || error) }));
  }
}
