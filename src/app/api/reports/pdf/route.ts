import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";
import { requireAuth } from "@/shared/lib/auth-utils";
import { checkRateLimit, rateLimitResponse } from "@/shared/lib/rate-limiter";
import PDFDocument from "pdfkit";

export async function GET(req: Request) {
  try {
    const session = await requireAuth();
    const ip = req.headers.get("x-forwarded-for") ?? "report-pdf";
    if (!checkRateLimit(`report-pdf:${ip}`, 10).ok) return rateLimitResponse();

    const debts = await prisma.debt.findMany({
      where: { userId: session.user.id },
      include: { customer: { select: { name: true } } },
    });

    const doc = new PDFDocument({ size: "A4", margin: 50 });
    const chunks: Buffer[] = [];
    doc.on("data", (chunk) => chunks.push(chunk));

    doc.fontSize(20).text("ديونDZ - تقرير الديون", { align: "right" });
    doc.moveDown();
    doc.fontSize(12).text(`تاريخ التقرير: ${new Date().toLocaleDateString("ar-DZ")}`, { align: "right" });
    doc.moveDown();

    debts.forEach((debt) => {
      doc.fontSize(10).text(
        `الزبون: ${debt.customer.name} | المبلغ: ${debt.amount} د.ج | المدفوع: ${debt.paidAmount} د.ج | الحالة: ${debt.status}`,
        { align: "right" },
      );
    });

    doc.end();

    const pdfBuffer = Buffer.concat(chunks);

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="debt-report-${Date.now()}.pdf"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
