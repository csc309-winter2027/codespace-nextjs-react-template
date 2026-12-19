import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.d";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

const createDb = () =>
  postgres({
    contract,
    url: process.env["DATABASE_URL"],
  });

// Reuse the client when Next.js reloads modules during development.
const globalForDb = globalThis as unknown as {
  prismaDb?: ReturnType<typeof createDb>;
};

export const db = globalForDb.prismaDb ?? createDb();
if (process.env.NODE_ENV !== "production") globalForDb.prismaDb = db;

export const models = db.orm.public;
