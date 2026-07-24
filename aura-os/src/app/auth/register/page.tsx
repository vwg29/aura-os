"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Building2, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { z } from "zod";

const industries = [
  { value: "RESTAURANTS", label: "Restaurants & Food Chains", icon: "🍽️" },
  { value: "PHARMACIES", label: "Pharmacies & Medical", icon: "💊" },
  { value: "SUPERMARKETS", label: "Supermarkets & Retail", icon: "🛒" },
  { value: "FASHION", label: "Fashion & Apparel", icon: "👔" },
  { value: "BEAUTY", label: "Beauty & Cosmetics", icon: "💄" },
  { value: "AUTO_PARTS", label: "Auto Parts & Service", icon: "🔧" },
  { value: "FURNITURE", label: "Furniture & Equipment", icon: "🪑" },
];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      companyName: formData.get("companyName") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      confirmPassword: formData.get("confirmPassword") as string,
      industry: formData.get("industry") as string,
      phone: formData.get("phone") as string,
      country: formData.get("country") as string,
      city: formData.get("city") as string,
    };

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Registration failed");

      router.push("/auth/login?registered=true");
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-aura-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-aura-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-aura-cyan/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-lg"
      >
        <div className="glass-strong rounded-2xl p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-aura-accent to-aura-cyan flex items-center justify-center">
              <Building2 className="w-6 h-6 text-black" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center text-aura-text mb-2">
            Create Company HQ
          </h1>
          <p className="text-aura-text-muted text-center mb-8">
            Start your free trial — 30 days free
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                Company Name *
              </label>
              <input
                name="companyName"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                placeholder="Acme Corporation"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                Business Email *
              </label>
              <input
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                placeholder="hq@company.com"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 pr-10 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-aura-text-muted"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    required
                    className="w-full px-4 py-3 pr-10 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-aura-text-muted"
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                Industry *
              </label>
              <div className="relative">
                <select
                  name="industry"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all appearance-none"
                >
                  <option value="">Select Industry</option>
                  {industries.map((ind) => (
                    <option key={ind.value} value={ind.value}>
                      {ind.icon} {ind.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-text-muted pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                  Phone
                </label>
                <input
                  name="phone"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                  placeholder="+964 750 123 4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                  Country
                </label>
                <input
                  name="country"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                  placeholder="Iraq"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-aura-text-muted mb-1.5">
                City
              </label>
              <input
                name="city"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-aura-text focus:outline-none focus:border-aura-accent/50 focus:ring-1 focus:ring-aura-accent/50 transition-all"
                placeholder="Baghdad"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-aura-accent to-aura-accent-hover text-black font-semibold hover:shadow-glow transition-all disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Start Free Trial"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-aura-text-muted">
            Already have an account?{" "}
            <a href="/auth/login" className="text-aura-accent hover:underline">
              Sign In
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}