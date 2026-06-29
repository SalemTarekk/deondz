import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as { prisma?: PrismaClient };

function getClient() {
  if (!globalForPrisma.prisma) {
    const adapterFactory = new PrismaLibSql({
      url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
    });
    globalForPrisma.prisma = new PrismaClient({ adapter: adapterFactory });
  }
  return globalForPrisma.prisma;
}

export const prisma = getClient();
