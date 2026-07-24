import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerCompanySchema = z.object({
  companyName: z.string().min(2, "Company name required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Minimum 8 characters"),
  confirmPassword: z.string(),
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
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const createBranchSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  country: z.string().optional(),
  region: z.string().optional(),
  city: z.string().optional(),
  address: z.string().optional(),
  managerName: z.string().optional(),
  password: z.string().min(6),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterCompanyInput = z.infer<typeof registerCompanySchema>;
export type CreateBranchInput = z.infer<typeof createBranchSchema>;