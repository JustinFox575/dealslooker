import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { memoryAdapter } from "better-auth/adapters/memory";
import { regions } from "@/lib/locale";

/**
 * Auth storage: in-memory for Cloudflare Workers compatibility.
 * Local Node can still set AUTH_ADAPTER=sqlite later with D1/SQLite;
 * better-sqlite3 cannot run on Workers.
 */
function createDatabase() {
  if (process.env.AUTH_ADAPTER === "sqlite") {
    try {
      // Local-only optional path; ignored on Workers builds that set AUTH_ADAPTER=memory.
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { existsSync, mkdirSync } = require("node:fs") as typeof import("node:fs");
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { join } = require("node:path") as typeof import("node:path");
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const Database = require("better-sqlite3") as typeof import("better-sqlite3");
      const dataDir = join(process.cwd(), "data");
      if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });
      const sqlite = new Database(join(dataDir, "auth.sqlite"));
      sqlite.exec(`
        CREATE TABLE IF NOT EXISTS user (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          emailVerified INTEGER NOT NULL DEFAULT 0,
          image TEXT,
          createdAt TEXT NOT NULL,
          updatedAt TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS session (
          id TEXT PRIMARY KEY,
          expiresAt TEXT NOT NULL,
          token TEXT NOT NULL UNIQUE,
          createdAt TEXT NOT NULL,
          updatedAt TEXT NOT NULL,
          ipAddress TEXT,
          userAgent TEXT,
          userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE
        );
        CREATE TABLE IF NOT EXISTS account (
          id TEXT PRIMARY KEY,
          accountId TEXT NOT NULL,
          providerId TEXT NOT NULL,
          userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
          accessToken TEXT,
          refreshToken TEXT,
          idToken TEXT,
          accessTokenExpiresAt TEXT,
          refreshTokenExpiresAt TEXT,
          scope TEXT,
          password TEXT,
          createdAt TEXT NOT NULL,
          updatedAt TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS verification (
          id TEXT PRIMARY KEY,
          identifier TEXT NOT NULL,
          value TEXT NOT NULL,
          expiresAt TEXT NOT NULL,
          createdAt TEXT,
          updatedAt TEXT
        );
      `);
      return sqlite;
    } catch {
      // Fall through to memory if native sqlite is unavailable.
    }
  }
  return memoryAdapter({});
}

const google =
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {};

const apple =
  process.env.APPLE_CLIENT_ID && process.env.APPLE_CLIENT_SECRET
    ? {
        apple: {
          clientId: process.env.APPLE_CLIENT_ID,
          clientSecret: process.env.APPLE_CLIENT_SECRET,
        },
      }
    : {};

function origins() {
  const hosts = ["localhost", "127.0.0.1", ...regions.map((region) => `${region.id}.localhost`)];
  const local = hosts.flatMap((host) => [`http://${host}:3456`, `http://${host}:3000`]);
  const live = [
    "https://dealslooker.com",
    "https://www.dealslooker.com",
    ...regions.map((region) => `https://${region.id}.dealslooker.com`),
  ];
  const fromEnv = process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : [];
  return [...local, ...live, ...fromEnv];
}

export const auth = betterAuth({
  appName: "Dealslooker",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3456",
  secret: process.env.BETTER_AUTH_SECRET || "dev-only-change-me-dealslooker-secret",
  database: createDatabase(),
  trustedOrigins: origins(),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders: { ...google, ...apple },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  plugins: [nextCookies()],
});

export const oauthProviders = {
  google: Boolean(google.google),
  apple: Boolean(apple.apple),
};
