import { prisma } from "@/shared/lib/prisma";
import { z } from "zod/v4";

export const upsertSettingsSchema = z.object({
  currency: z.string().default("DZD"),
  locale: z.string().default("ar"),
  timezone: z.string().default("Africa/Algiers"),
  receiptFooter: z.string().optional(),
  defaultPaymentMethod: z.string().default("cash"),
});

export type UpsertSettingsInput = z.infer<typeof upsertSettingsSchema>;

export async function getSettings(userId: string) {
  try {
    const settings = await prisma.storeSettings.findUnique({
      where: { userId },
    });
    return { data: settings, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}

export async function upsertSettings(userId: string, data: UpsertSettingsInput) {
  try {
    const validated = upsertSettingsSchema.parse(data);
    const settings = await prisma.storeSettings.upsert({
      where: { userId },
      update: validated,
      create: { ...validated, userId },
    });
    return { data: settings, error: null };
  } catch (error) {
    return { data: null, error: String(error) };
  }
}
