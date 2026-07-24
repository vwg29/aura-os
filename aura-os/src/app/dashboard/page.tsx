import { auth } from "@/lib/auth-instance";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { motion } from "framer-motion";
import { Building2, Users, Package, AlertCircle } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  
  if (!session?.user?.companyId) {
    redirect("/auth/login");
  }

  const companyId = session.user.companyId;

  // Fetch summary data
  const [branchCount, employeeCount, inventoryCount, complaintCount] = await Promise.all([
    db.branch.count({ where: { companyId } }),
    db.user.count({ where: { companyId } }),
    db.inventoryItem.count({ where: { companyId } }),
    db.complaint.count({ where: { companyId, status: "OPEN" } }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-aura-text">
          HQ Dashboard
        </h1>
        <span className="text-sm text-aura-text-muted">
          {session.user.role === "HQ_ADMIN" ? "Company HQ" : "Branch Manager"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Branches", value: branchCount, icon: Building2, color: "from-aura-accent to-aura-accent-hover" },
          { label: "Employees", value: employeeCount, icon: Users, color: "from-blue-400 to-blue-600" },
          { label: "Inventory Items", value: inventoryCount, icon: Package, color: "from-purple-400 to-purple-600" },
          { label: "Open Complaints", value: complaintCount, icon: AlertCircle, color: "from-orange-400 to-orange-600" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="glass rounded-xl p-6 hover-lift"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-aura-text">{stat.value}</span>
            </div>
            <p className="text-sm text-aura-text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-aura-text mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <a
            href="/dashboard/branches/new"
            className="px-4 py-2 rounded-lg bg-aura-accent/10 text-aura-accent border border-aura-accent/20 hover:bg-aura-accent/20 transition-colors text-sm font-medium"
          >
            + New Branch
          </a>
          <a
            href="/dashboard/agencies/new"
            className="px-4 py-2 rounded-lg bg-aura-cyan/10 text-aura-cyan border border-aura-cyan/20 hover:bg-aura-cyan/20 transition-colors text-sm font-medium"
          >
            + New Agency
          </a>
          <a
            href="/dashboard/employees/new"
            className="px-4 py-2 rounded-lg bg-white/5 text-aura-text border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
          >
            + New Employee
          </a>
        </div>
      </div>
    </div>
  );
}