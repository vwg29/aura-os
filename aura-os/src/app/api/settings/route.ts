import { NextResponse } from "next/server";
import { auth } from "@/lib/auth-instance";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.companyId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const language = formData.get("language") as string;
    const currency = formData.get("currency") as string;
    const timezone = formData.get("timezone") as string;
    const dateFormat = formData.get("dateFormat") as string;

    await db.companySettings.upsert({
      where: { companyId: session.user.companyId },
      update: { language, currency, timezone, dateFormat },
      create: {
        companyId: session.user.companyId,
        language,
        currency,
        timezone,
        dateFormat,
      },
    });

    await db.company.update({
      where: { id: session.user.companyId },
      data: { currency, language },
    });

    return NextResponse.redirect(new URL("/dashboard/settings", req.url));
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}