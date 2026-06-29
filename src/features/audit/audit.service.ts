import { prisma } from "@/shared/lib/prisma";
import { headers } from "next/headers";

export async function logAudit(params: {
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  details?: object;
}) {
  try {
    let ip: string | undefined;
    try {
      const h = await headers();
      ip = h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? undefined;
    } catch {}

    await prisma.auditLog.create({
      data: {
        userId: params.userId,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId,
        details: params.details ? JSON.stringify(params.details) : null,
        ip,
      },
    });
  } catch {}
}

export async function getAuditLogs(page = 1, pageSize = 50) {
  const skip = (page - 1) * pageSize;
  const [logs, total] = await Promise.all([
    prisma.auditLog.findMany({
      skip,
      take: pageSize,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
    prisma.auditLog.count(),
  ]);
  return { logs, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}
