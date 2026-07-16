import { after } from "next/server";

import { AnalyticsEventType } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export function recordEvent(type: AnalyticsEventType, referenceId?: string) {
  after(async () => {
    try {
      await prisma.analyticsEvent.create({ data: { type, referenceId } });
    } catch (error) {
      console.error("Failed to record analytics event", type, error);
    }
  });
}
