<div align="center">

# ⚙️ QurbaniHat Server

### The NestJS + TypeScript backend powering the QurbaniHat livestock booking platform.

**Animals catalogue API, search/filter/price sorting, and Better Auth email + Google authentication backed by MongoDB.**

[![Live Server](https://img.shields.io/badge/⚙️_Live_Server-qurbanihat--server.vercel.app-059669?style=for-the-badge)](https://qurbanihat-server.vercel.app)
[![Live Client](https://img.shields.io/badge/🌐_Live_Client-qurbanihat--client.vercel.app-0f766e?style=for-the-badge)](https://qurbanihat-client.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-qurbanihat--server-181717?style=for-the-badge&logo=github)](https://github.com/ahsanramin/qurbanihat-server)

![NestJS](https://img.shields.io/badge/NestJS_11-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Better Auth](https://img.shields.io/badge/Better_Auth-000000?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js_22-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)

![QurbaniHat client homepage](https://image.thum.io/get/width/1200/crop/675/noanimate/https://qurbanihat-client.vercel.app/)

</div>

---

## ✨ Overview

This server is the production backend for **[QurbaniHat](https://qurbanihat-client.vercel.app)**, a SaaS-level Qurbani livestock booking platform. It serves the 15-animal catalogue, powers search, type filtering and price sorting, and handles secure authentication — email/password plus Google sign-in with automatic account linking — persisted in **MongoDB Atlas**. The root route serves a premium emerald/gold API landing page with full documentation.

| | |
|---|---|
| ⚙️ **Live Server** | https://qurbanihat-server.vercel.app |
| 🌐 **Live Client** | https://qurbanihat-client.vercel.app |
| 🗄️ **Server Repository** | https://github.com/ahsanramin/qurbanihat-server |
| 💻 **Client Repository** | https://github.com/ahsanramin/qurbanihat-client |
| 👨‍💻 **Developer** | [Ahsan Labib Ramin](https://ahsans-labib-ramin-portfolio.vercel.app) |

---

## 🚀 Key Features

- 🐄 **Animals API** — full catalogue with search, type filter and price sort
- 🔍 **Animal details API** — single-animal lookup by ID
- 🔐 **Better Auth** — email/password registration & login, Google OAuth
- 🔗 **Account linking** — Google sign-in links to an existing manual account with the same email
- 🗄️ **MongoDB persistence** — users, sessions, accounts and verification stored in MongoDB Atlas
- ❤️ **Health endpoints** — service status plus database mode and write health-check
- 🎨 **Premium API landing & docs** — emerald/gold documentation page at `/` and `/docs`
- ☁️ **Serverless-ready** — cached MongoDB connection, deployed on Vercel with Node 22

---

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Premium API landing page |
| `GET` | `/docs` | API documentation |
| `GET` | `/health` | Health check — returns status and database mode |
| `GET` | `/health/db` | Database write health-check |
| `GET` | `/animals` | All animals — supports `?search=`, `?type=` and `?sort=price-asc\|price-desc` |
| `GET` | `/animals/:id` | Single animal details |
| `POST` | `/api/auth/sign-up/email` | Register with email/password |
| `POST` | `/api/auth/sign-in/email` | Login with email/password |
| `POST` | `/api/auth/sign-in/social` | Google sign-in |
| `GET` | `/api/auth/get-session` | Current session |

### Example

```bash
curl "https://qurbanihat-server.vercel.app/animals?sort=price-asc&type=Cow"
curl "https://qurbanihat-server.vercel.app/health"
# {"status":"ok","database":"mongodb"}
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | NestJS 11 + Express platform |
| Language | TypeScript |
| Authentication | Better Auth (email/password + Google OAuth) |
| Database | MongoDB Atlas (official `mongodb` driver) |
| Validation | Zod |
| Runtime | Node.js 22 |
| Deployment | Vercel serverless |

## 📦 NPM Packages

`@nestjs/common` · `@nestjs/core` · `@nestjs/platform-express` · `better-auth` · `express` · `mongodb` · `zod` · `rxjs` · `reflect-metadata` · `typescript`

---

## ⚡ Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/ahsanramin/qurbanihat-server.git
cd qurbanihat-server

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env

# 4. Build and start
npm run build
npm start
```

### Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port (local development) |
| `CLIENT_URL` | Client origin, e.g. `https://qurbanihat-client.vercel.app` |
| `BETTER_AUTH_URL` | Set to the **client origin** in production (see note below) |
| `BETTER_AUTH_SECRET` | Better Auth secret — generate a strong random value |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `MONGODB_DB` | Database name (default `qurbaniHat`) |

> ⚠️ **Auth routing note:** Auth runs through the client origin — the client proxies `/api/auth/*` to this server so cookies stay first-party. In production set both `CLIENT_URL` and `BETTER_AUTH_URL` to the client origin, never the server origin, otherwise Google's OAuth callback lands on the server domain and fails with `state_mismatch`.
>
> Google Cloud authorized redirect URI: `https://qurbanihat-client.vercel.app/api/auth/callback/google`
>
> 🔒 Never commit real secrets. Keep values only in local `.env` and Vercel Environment Variables.

---

## 🗂️ Project Structure

```text
src/
├── main.ts          # Nest bootstrap + Better Auth handler mounting
├── auth.ts          # Better Auth config, MongoDB adapter, Google provider
├── animals.json     # 15-animal catalogue dataset
├── landing.ts       # Premium API landing/docs page
├── app.controller.ts# Landing, docs, health and animals routes
└── app.module.ts    # Nest module wiring
```

## 🔗 Live Links & Resources

- ⚙️ Live Server — https://qurbanihat-server.vercel.app
- 🌐 Live Client — https://qurbanihat-client.vercel.app
- 💻 Client Repository — https://github.com/ahsanramin/qurbanihat-client
- 👨‍💻 Developer Portfolio — https://ahsans-labib-ramin-portfolio.vercel.app
- 🐙 Developer GitHub — https://github.com/ahsanramin

---

<div align="center">

### Crafted with ❤️ by **Ahsan Labib Ramin**

Full-Stack Web Developer · Netrokona, Bangladesh

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-059669?style=flat-square)](https://ahsans-labib-ramin-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-ahsanramin-181717?style=flat-square&logo=github)](https://github.com/ahsanramin)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/ahsan-labib-ramin)

</div>
