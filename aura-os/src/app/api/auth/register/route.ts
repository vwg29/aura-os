import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/lib/db";

const registerSchema = z.object({
  companyName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  industry: z.enum([
    "RESTAURANTS",
    "PHARMACIES",
    "SUPERMARKETS",
    "FASHION",
    "BEAUTY",
    "AUTO_PARTS",
    "FURNITURE",
  ]),
  phone: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input data" },
        { status: 400 }
      );
    }

    const { companyName, email, password, industry, phone, country, city } = parsed.data;

    // Check if email exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    // Create company and admin user in transaction
    const result = await db.$transaction(async (tx) => {
      const company = await tx.company.create({
        data: {
          name: companyName,
          email,
          phone,
          industry,
          country,
          city,
          status: "TRIAL",
          trialEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
          currency: "IQD",
          language: "ar",
        },
      });

      await tx.companySettings.create({
        data: {
          companyId: company.id,
          language: "ar",
          currency: "IQD",
        },
      });

      const user = await tx.user.create({
        data: {
          name: companyName,
          email,
          password: hashedPassword,
          role: "HQ_ADMIN",
          companyId: company.id,
        },
      });

      return { company, user };
    });

    return NextResponse.json({
      success: true,
      companyId: result.company.id,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}