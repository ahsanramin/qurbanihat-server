export function landingHtml(animalCount: number): string {
  const endpoints: Array<[string, string, string]> = [
    ["GET", "/health", "Server health check"],
    ["GET", "/animals", "All animals — supports ?search=, ?type=, ?sort=price-asc | price-desc"],
    ["GET", "/animals/:id", "Single animal details"],
    ["POST", "/api/auth/sign-up/email", "Register with email and password (Better Auth)"],
    ["POST", "/api/auth/sign-in/email", "Sign in with email and password"],
    ["GET", "/api/auth/get-session", "Current session"],
    ["POST", "/api/auth/sign-out", "Sign out"],
  ];
  const rows = endpoints
    .map(
      ([method, path, desc]) => `
        <a class="row" href="${path.startsWith("/api") ? "#" : path}">
          <span class="method ${method.toLowerCase()}">${method}</span>
          <code>${path}</code>
          <span class="desc">${desc}</span>
        </a>`,
    )
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>QurbaniHat Server — API</title>
<meta name="description" content="QurbaniHat livestock booking platform API — NestJS, TypeScript, Better Auth." />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%23065f46'/%3E%3Ctext x='50' y='68' font-size='56' text-anchor='middle' fill='%23fbbf24' font-family='Georgia' font-weight='bold'%3EQ%3C/text%3E%3C/svg%3E" />
<style>
  * { box-sizing: border-box; margin: 0; }
  body { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: #04120c; color: #ecfdf5; min-height: 100vh; }
  .glow { position: fixed; inset: 0; pointer-events: none; background:
    radial-gradient(700px 420px at 15% -5%, rgba(16,185,129,.35), transparent 60%),
    radial-gradient(640px 400px at 90% 0%, rgba(245,158,11,.22), transparent 60%),
    radial-gradient(800px 500px at 50% 110%, rgba(6,95,70,.35), transparent 60%); }
  .wrap { position: relative; max-width: 980px; margin: 0 auto; padding: 56px 20px 72px; }
  .badge { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border: 1px solid rgba(251,191,36,.4); border-radius: 999px; color: #fcd34d; font-size: 12px; letter-spacing: .18em; text-transform: uppercase; background: rgba(251,191,36,.07); }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; box-shadow: 0 0 12px #34d399; }
  h1 { font-family: Georgia, "Times New Roman", serif; font-size: clamp(44px, 8vw, 76px); line-height: 1.02; margin: 22px 0 14px; }
  h1 .gold { background: linear-gradient(92deg, #f59e0b, #fde68a 55%, #d97706); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .sub { color: #a7f3d0; font-size: clamp(16px, 2.4vw, 19px); line-height: 1.65; max-width: 640px; }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin: 36px 0; }
  .card { border: 1px solid rgba(52,211,153,.22); border-radius: 20px; padding: 20px; background: linear-gradient(160deg, rgba(6,95,70,.35), rgba(4,18,12,.6)); backdrop-filter: blur(8px); }
  .card b { display: block; font-size: 30px; color: #fde68a; font-family: Georgia, serif; }
  .card span { color: #6ee7b7; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; }
  h2 { font-family: Georgia, serif; font-size: 28px; margin: 8px 0 16px; }
  .rows { border: 1px solid rgba(52,211,153,.22); border-radius: 20px; overflow: hidden; background: rgba(4,18,12,.55); }
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 15px 18px; text-decoration: none; color: inherit; border-bottom: 1px solid rgba(52,211,153,.12); transition: background .2s; }
  .row:last-child { border-bottom: 0; }
  .row:hover { background: rgba(16,185,129,.09); }
  .method { font-size: 11px; font-weight: 800; letter-spacing: .1em; padding: 4px 9px; border-radius: 7px; }
  .get { background: rgba(16,185,129,.18); color: #6ee7b7; }
  .post { background: rgba(245,158,11,.18); color: #fcd34d; }
  code { font-family: ui-monospace, Consolas, monospace; color: #fef3c7; font-size: 14px; }
  .desc { color: #9fd8c0; font-size: 14px; }
  .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
  .btn { padding: 13px 24px; border-radius: 999px; font-weight: 700; text-decoration: none; font-size: 15px; }
  .btn-gold { background: linear-gradient(92deg, #f59e0b, #fbbf24); color: #1c1005; }
  .btn-ghost { border: 1px solid rgba(52,211,153,.45); color: #a7f3d0; }
  footer { margin-top: 52px; color: #5f8f7a; font-size: 14px; line-height: 1.7; }
  footer a { color: #fcd34d; text-decoration: none; }
</style>
</head>
<body>
<div class="glow"></div>
<main class="wrap">
  <span class="badge"><span class="dot"></span> API Online · v1.0.0</span>
  <h1>Qurbani<span class="gold">Hat</span> Server</h1>
  <p class="sub">The NestJS + TypeScript backend for the QurbaniHat livestock booking platform — animals catalogue, search, filter, price sorting and Better Auth email + Google authentication.</p>
  <section class="stats">
    <div class="card"><b>${animalCount}</b><span>Animals Listed</span></div>
    <div class="card"><b>7</b><span>API Endpoints</span></div>
    <div class="card"><b>NestJS</b><span>TypeScript Backend</span></div>
    <div class="card"><b>Auth</b><span>Email + Google</span></div>
  </section>
  <h2>API Documentation</h2>
  <section class="rows">${rows}</section>
  <div class="cta">
    <a class="btn btn-gold" href="/animals">Browse Animals API</a>
    <a class="btn btn-ghost" href="/health">Health Check</a>
    <a class="btn btn-ghost" href="https://qurbanihat-client.vercel.app">Open QurbaniHat</a>
  </div>
  <footer>
    Crafted by <a href="https://ahsans-labib-ramin-portfolio.vercel.app">Ahsan Labib Ramin</a> ·
    <a href="https://github.com/ahsanramin/qurbanihat-server">GitHub Server</a> ·
    <a href="https://github.com/ahsanramin/qurbanihat-client">GitHub Client</a><br />
    Knowledge · Discipline · Service
  </footer>
</main>
</body>
</html>`;
}
