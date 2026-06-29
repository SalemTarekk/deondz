import { NextResponse } from "next/server";
import { prisma } from "@/shared/lib/prisma";

const CHARGILY_WEBHOOK_SECRET = process.env.CHARGILY_WEBHOOK_SECRET ?? "test-secret";

export async function POST(req: Request) {
  try {
    const signature = req.headers.get("x-chargily-signature");
    if (signature !== CHARGILY_WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const body = await req.json();
    const { type, data } = body;

    if (type === "subscription.created" || type === "subscription.updated") {
      const user = await prisma.user.findUnique({
        where: { email: data.customer_email },
      });
      if (user) {
        await prisma.subscription.upsert({
          where: { userId: user.id },
          update: {
            plan: data.plan ?? "pro",
            status: data.status ?? "active",
            chargilySubscriptionId: data.id,
            currentPeriodEnd: data.current_period_end ? new Date(data.current_period_end * 1000) : null,
          },
          create: {
            userId: user.id,
            plan: data.plan ?? "pro",
            status: data.status ?? "active",
            chargilySubscriptionId: data.id,
            currentPeriodEnd: data.current_period_end ? new Date(data.current_period_end * 1000) : null,
          },
        });
      }
    }

    if (type === "payment.succeeded") {
      const sub = await prisma.subscription.findFirst({
        where: { chargilySubscriptionId: data.subscription_id },
      });
      if (sub) {
        await prisma.paymentHistory.create({
          data: {
            subscriptionId: sub.id,
            userId: sub.userId,
            amount: data.amount / 100,
            chargilyPaymentId: data.id,
            method: data.payment_method,
          },
        });
      }
    }

    if (type === "subscription.expired") {
      const sub = await prisma.subscription.findFirst({
        where: { chargilySubscriptionId: data.id },
      });
      if (sub) {
        await prisma.subscription.update({
          where: { id: sub.id },
          data: { status: "expired" },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
