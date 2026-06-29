import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";
import ExcelJS from "exceljs";

export async function GET(req: Request) {
  try {
    const session = await requireAuth();
    const ip = req.headers.get("x-forwarded-for") ?? "report-excel";
    if (!checkRateLimit(`report-excel:${ip}`, 10).ok) return rateLimitResponse();

    const debts = await prisma.debt.findMany({
      where: { userId: session.user.id },
      include: { customer: { select: { name: true } } },
    });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("الديون");

    sheet.columns = [
      { header: "الزبون", key: "customer", width: 20 },
      { header: "المبلغ", key: "amount", width: 15 },
      { header: "المدفوع", key: "paid", width: 15 },
      { header: "المتبقي", key: "remaining", width: 15 },
      { header: "الحالة", key: "status", width: 10 },
    ];

    debts.forEach((debt) => {
      sheet.addRow({
        customer: debt.customer.name,
        amount: debt.amount,
        paid: debt.paidAmount,
        remaining: debt.amount - debt.paidAmount,
        status: debt.status,
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="debt-report-${Date.now()}.xlsx"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
