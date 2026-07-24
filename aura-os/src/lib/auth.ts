import { NextAuthConfig } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "./db";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const authConfig: NextAuthConfig = {
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        const user = await db.user.findUnique({
          where: { email },
          include: { company: true, branch: true },
        });

        if (!user || !user.password) return null;

        // Check account lockout
        if (user.lockedUntil && user.lockedUntil > new Date()) {
          throw new Error("Account locked. Try again later.");
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
          // Increment failed logins
          const failedLogins = user.failedLogins + 1;
          const updates: { failedLogins: number; lockedUntil?: Date } = {
            failedLogins,
          };

          if (failedLogins >= 5) {
            const lockoutDuration = Math.pow(2, failedLogins - 5) * 15; // minutes
            updates.lockedUntil = new Date(Date.now() + lockoutDuration * 60000);
          }

          await db.user.update({
            where: { id: user.id },
            data: updates,
          });

          return null;
        }

        // Reset failed logins on success
        if (user.failedLogins > 0) {
          await db.user.update({
            where: { id: user.id },
            data: { failedLogins: 0, lockedUntil: null },
          });
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          companyId: user.companyId,
          branchId: user.branchId,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.companyId = user.companyId;
        token.branchId = user.branchId;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub as string;
        session.user.role = token.role as string;
        session.user.companyId = token.companyId as string | null;
        session.user.branchId = token.branchId as string | null;
      }
      return session;
    },
  },
};