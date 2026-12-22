# QurbaniHat Server

NestJS + TypeScript backend for the QurbaniHat livestock booking platform.

## Live URL
To be added after deployment.

## Key Features
- Animals API with search, type filter and price sort (`GET /animals`)
- Animal details API (`GET /animals/:id`)
- Better Auth email/password and Google login (`/api/auth/*`)
- Health endpoint (`GET /health`)

## Tech Stack
NestJS, TypeScript, Express, Better Auth

## NPM Packages
@nestjs/common, @nestjs/core, @nestjs/platform-express, better-auth, express, rxjs

## Run Locally
```bash
npm install
cp .env.example .env
npm run build
npm start
```

## Environment
`PORT`, `CLIENT_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

Auth runs through the client origin (the client proxies `/api/auth/*` to this
server), so in production set both `CLIENT_URL` and `BETTER_AUTH_URL` to the
client origin (e.g. `https://qurbanihat-client.vercel.app`), never the server
origin — otherwise Google's OAuth callback lands on the server domain and
fails with `state_mismatch`. Google Cloud authorized redirect URI:
`https://qurbanihat-client.vercel.app/api/auth/callback/google`.

## API
- GET /animals?sort=price-asc|price-desc&type=Cow&search=deshi
- GET /animals/:id
- POST /api/auth/sign-up/email
- POST /api/auth/sign-in/email
